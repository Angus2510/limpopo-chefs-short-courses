import { Resend } from "resend";
import { COURSE_START_TIMES, formatDate } from "@/lib/courses";

type BookingReminder = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  courseId: string;
  courseTitle: string;
  campus: string;
  date: string;
  participants: number;
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function sendBookingReminder(booking: BookingReminder) {
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.RESEND_FROM_EMAIL;

  if (!apiKey || !fromEmail) {
    throw new Error(
      "Missing RESEND_API_KEY or RESEND_FROM_EMAIL; booking reminder was not sent",
    );
  }

  const resend = new Resend(apiKey);
  const customerName = `${booking.firstName} ${booking.lastName}`.trim();
  const formattedDate = formatDate(booking.date);
  const startTime = COURSE_START_TIMES[booking.courseId] ?? "To be confirmed";
  const text = [
    `Hello ${customerName},`,
    "",
    "This is a reminder that your course is tomorrow.",
    `Course: ${booking.courseTitle}`,
    `Date: ${formattedDate}`,
    `Start time: ${startTime}`,
    `Campus: ${booking.campus}`,
    `Participants: ${booking.participants}`,
    `Booking reference: ${booking.id}`,
    "",
    "We look forward to welcoming you!",
    "Limpopo Chefs Academy",
  ].join("\n");
  const html = `
    <div style="margin:0;background:#f3f3f3;padding:32px 16px;font-family:Arial,sans-serif;color:#131313">
      <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e5e5e5;border-radius:12px;overflow:hidden">
        <div style="background:#315631;padding:24px;color:#ffffff">
          <p style="margin:0 0 8px;font-size:12px;letter-spacing:1px;text-transform:uppercase;opacity:.75">Limpopo Chefs Academy</p>
          <h1 style="margin:0;font-size:24px;line-height:1.25">Your course is tomorrow</h1>
        </div>
        <div style="padding:24px">
          <p style="margin:0 0 20px;font-size:16px;line-height:1.5">Hello ${escapeHtml(customerName)}, this is a friendly reminder about your upcoming course.</p>
          <div style="border:1px solid #e5e5e5;border-radius:8px;padding:16px">
            <p style="margin:0 0 12px;font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#666">Booking details</p>
            <p style="margin:8px 0"><strong>Course:</strong> ${escapeHtml(booking.courseTitle)}</p>
            <p style="margin:8px 0"><strong>Date:</strong> ${escapeHtml(formattedDate)}</p>
            <p style="margin:8px 0"><strong>Start time:</strong> ${escapeHtml(startTime)}</p>
            <p style="margin:8px 0"><strong>Campus:</strong> ${escapeHtml(booking.campus)}</p>
            <p style="margin:8px 0"><strong>Participants:</strong> ${booking.participants}</p>
            <p style="margin:8px 0 0"><strong>Booking reference:</strong> ${escapeHtml(booking.id)}</p>
          </div>
          <p style="margin:20px 0 0;font-size:14px;line-height:1.5;color:#454545">We look forward to welcoming you!<br />Limpopo Chefs Academy</p>
        </div>
      </div>
    </div>
  `;

  const { error } = await resend.emails.send(
    {
      from: fromEmail,
      to: booking.email,
      subject: `Reminder: ${booking.courseTitle} is tomorrow`,
      html,
      text,
    },
    { idempotencyKey: `course-reminder:${booking.id}:${booking.date}` },
  );

  if (error) {
    throw new Error(`Resend failed to send reminder: ${error.message}`);
  }
}
