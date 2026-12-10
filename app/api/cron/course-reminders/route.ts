import { prisma } from "@/lib/prisma";
import { sendBookingReminder } from "@/lib/booking-reminder-email";

function getTomorrowInSouthAfrica(now: Date) {
  const dateParts = new Map(
    new Intl.DateTimeFormat("en-ZA", {
      timeZone: "Africa/Johannesburg",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    })
      .formatToParts(now)
      .map(({ type, value }) => [type, value]),
  );
  const tomorrow = new Date(
    Date.UTC(
      Number(dateParts.get("year")),
      Number(dateParts.get("month")) - 1,
      Number(dateParts.get("day")) + 1,
    ),
  );

  return tomorrow.toISOString().slice(0, 10);
}

export async function GET(request: Request) {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) {
    console.error("[course-reminders] CRON_SECRET is not configured");
    return Response.json({ error: "Cron is not configured" }, { status: 500 });
  }

  if (request.headers.get("authorization") !== `Bearer ${cronSecret}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const date = getTomorrowInSouthAfrica(new Date());
  let bookings;

  try {
    bookings = await prisma.booking.findMany({
      where: { date, status: "paid" },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        courseId: true,
        courseTitle: true,
        campus: true,
        date: true,
        participants: true,
      },
    });
  } catch (error) {
    console.error(`[course-reminders] Failed to load bookings for ${date}`, error);
    return Response.json(
      { error: "Failed to load bookings" },
      { status: 500 },
    );
  }

  let sent = 0;
  let failed = 0;

  for (const booking of bookings) {
    try {
      await sendBookingReminder(booking);
      sent += 1;
    } catch (error) {
      failed += 1;
      console.error(
        `[course-reminders] Failed to send reminder for booking ${booking.id}`,
        error,
      );
    }
  }

  if (failed > 0) {
    return Response.json(
      { date, sent, failed },
      { status: 502 },
    );
  }

  return Response.json({ date, sent, failed });
}
