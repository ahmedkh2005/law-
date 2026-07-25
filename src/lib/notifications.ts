/**
 * Premium Notification Service
 * Integrates instant alerts for administrative officers via Telegram, Email, and WhatsApp mocks.
 */

export interface NotificationPayload {
  clientName: string;
  phone: string;
  subject: string;
  date: string;
  type: "consultation" | "appointment";
}

export async function sendSystemNotification(payload: NotificationPayload): Promise<boolean> {
  const telegramBotToken = process.env.TELEGRAM_BOT_TOKEN;
  const telegramChatId = process.env.TELEGRAM_CHAT_ID;
  
  const textMessage = `
🏛️ *New Law Firm Request Received*
───────────────────
👤 *Client:* ${payload.clientName}
📞 *Phone:* ${payload.phone}
📂 *Type:* ${payload.type.toUpperCase()}
📝 *Subject:* ${payload.subject}
📅 *Date:* ${payload.date}
───────────────────
_Action Required: Log into Admin Dashboard to respond._
`;

  // 1. Log locally
  console.log("🔔 [Notification Service]: Message dispatched", textMessage);
  
  // Store notification in mock admin notification queue in localStorage
  if (typeof window !== "undefined") {
    const queue = JSON.parse(localStorage.getItem("admin_notifications") || "[]");
    queue.unshift({
      id: "notif-" + Math.random().toString(36).substring(2, 9),
      read: false,
      title: `New ${payload.type}`,
      body: `${payload.clientName} submitted a request regarding "${payload.subject}"`,
      timestamp: new Date().toISOString()
    });
    localStorage.setItem("admin_notifications", JSON.stringify(queue));
  }

  // 2. Dispatch to Telegram (if credentials are set)
  if (telegramBotToken && telegramChatId) {
    try {
      const url = `https://api.telegram.org/bot${telegramBotToken}/sendMessage`;
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: telegramChatId,
          text: textMessage,
          parse_mode: "Markdown",
        }),
      });
      if (!response.ok) {
        console.error("Failed to send Telegram alert", await response.text());
      } else {
        console.log("Telegram alert sent successfully");
      }
    } catch (e) {
      console.error("Telegram notification error:", e);
    }
  }

  // 3. Dispatch to Email API (e.g. Resend, Sendgrid placeholder)
  // Inside the browser/action context we mock email dispatch:
  console.log(`✉️ [Email System]: Send confirmation email to ${payload.clientName} (Phone: ${payload.phone})`);
  
  // 4. Future WhatsApp API hook
  // In a real environment, you would instantiate client.messages.create via Twilio/WhatsApp Business API:
  // console.log(`[WhatsApp Business SDK]: post payload to sandbox route: whatsapp:${payload.phone}`);

  return true;
}
