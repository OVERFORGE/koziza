import nodemailer from 'nodemailer';

// Configure this with a real Gmail account and an App Password
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendOrderProcessingEmail = async (userEmail: string, orderId: string, amount: number) => {
  try {
    const mailOptions = {
      from: `"Koziza Store" <${process.env.EMAIL_USER}>`,
      to: userEmail,
      subject: 'Order Received & Processing! 🎀',
      html: `
        <div style="font-family: 'Courier New', monospace; max-width: 600px; margin: 0 auto; color: #57534e; text-align: center; background-color: #ffffff; padding: 40px; border: 2px dashed #DAADB0; border-radius: 20px;">
          <div style="background-color: #F4E9E7; border-radius: 50%; width: 80px; height: 80px; line-height: 80px; font-size: 40px; margin: 0 auto 20px auto;">🌸</div>
          <h2 style="color: #DAADB0; font-weight: 900; letter-spacing: 1px; font-size: 24px;">Thank you for your order! 🍓</h2>
          <p style="font-size: 16px; font-weight: bold; margin-bottom: 30px;">Your order <span style="background-color: #C0DBB8; color: white; padding: 2px 8px; border-radius: 10px;">#${orderId.slice(-6)}</span> for <span style="color: #DAADB0;">${amount} QR</span> has been received and is currently processing.</p>
          <div style="background-color: #F4E9E7; padding: 20px; border-radius: 15px; text-align: left; margin-bottom: 30px;">
            <p style="margin: 0; font-size: 14px; font-weight: bold; color: #78716c;">
              We are verifying your Fawran payment. You will receive another email once your payment is confirmed and your cute items are ready to ship!
            </p>
          </div>
          <p style="font-size: 12px; color: #a8a29e; font-weight: bold; border-top: 2px dashed #F4E9E7; padding-top: 20px;">With love, <br/><span style="color: #DAADB0; font-size: 18px;">Koziza 💖</span></p>
        </div>
      `,
    };
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error("Failed to send processing email:", error);
  }
};

export const sendArtistNotificationEmail = async (orderId: string, amount: number) => {
  try {
    const artistEmail = process.env.ARTIST_EMAIL || process.env.EMAIL_USER;
    const mailOptions = {
      from: `"Koziza System" <${process.env.EMAIL_USER}>`,
      to: artistEmail,
      subject: `🚨 NEW ORDER: #${orderId.slice(-6)}`,
      html: `
        <div style="font-family: 'Courier New', monospace; max-width: 600px; margin: 0 auto; color: #57534e; background-color: #ffffff; padding: 30px; border: 2px solid #C0DBB8; border-radius: 20px;">
          <h2 style="color: #C0DBB8; font-weight: 900;">New Order Received! 💰</h2>
          <p>Order ID: <b>#${orderId}</b></p>
          <p>Amount: <b style="color: #DAADB0;">${amount} QR</b></p>
          <p style="background-color: #F4E9E7; padding: 15px; border-radius: 10px; font-weight: bold;">Please check your Fawran app (+974 33377691) to verify receipt of payment.</p>
          <p>Then, login to the <a href="${process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000'}/admin" style="color: #DAADB0;">Admin Dashboard</a> to Confirm the order.</p>
        </div>
      `,
    };
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error("Failed to send artist notification:", error);
  }
};

export const sendOrderStatusUpdateEmail = async (userEmail: string, orderId: string, status: string, pickupInfo?: { lat: number, lng: number, textAddress?: string, phone: string }) => {
  try {
    let extraContent = "";
    if (status === "Ready for pickup" && pickupInfo) {
      const mapsLink = `https://www.google.com/maps?q=${pickupInfo.lat},${pickupInfo.lng}`;
      extraContent = `
        <div style="margin-top: 30px; background-color: #F4E9E7; padding: 20px; border-radius: 15px; text-align: left;">
          <h3 style="color: #DAADB0; margin-top: 0; font-weight: 900; font-size: 18px;">🏠 Pickup Instructions</h3>
          <p style="font-weight: bold; font-size: 14px;">Your order is ready! Please come pick it up from my studio.</p>
          ${pickupInfo.textAddress ? `<p style="font-size: 14px;"><b>Address:</b> ${pickupInfo.textAddress}</p>` : ''}
          <a href="${mapsLink}" target="_blank" style="display: inline-block; margin-top: 10px; background-color: #C0DBB8; color: white; padding: 10px 20px; border-radius: 10px; text-decoration: none; font-weight: bold;">View on Google Maps 🗺️</a>
          <p style="margin-top: 15px; font-size: 14px;"><b>Contact WhatsApp:</b> ${pickupInfo.phone}</p>
        </div>
      `;
    }

    const mailOptions = {
      from: `"Koziza Store" <${process.env.EMAIL_USER}>`,
      to: userEmail,
      subject: `Order Update: ${status} 💌`,
      html: `
        <div style="font-family: 'Courier New', monospace; max-width: 600px; margin: 0 auto; color: #57534e; text-align: center; background-color: #ffffff; padding: 40px; border: 2px dashed #DAADB0; border-radius: 20px;">
          <div style="background-color: #F4E9E7; border-radius: 50%; width: 80px; height: 80px; line-height: 80px; font-size: 40px; margin: 0 auto 20px auto;">💌</div>
          <h2 style="color: #DAADB0; font-weight: 900; letter-spacing: 1px; font-size: 24px;">Order Status Update 🌸</h2>
          <p style="font-size: 16px; font-weight: bold; margin-bottom: 20px;">The status of your order <b>#${orderId.slice(-6)}</b> has been updated!</p>
          <div style="background-color: #C0DBB8; color: white; display: inline-block; padding: 15px 30px; border-radius: 30px; font-weight: 900; font-size: 20px; letter-spacing: 2px; text-transform: uppercase; box-shadow: 4px 4px 0px #DAADB0;">
            ${status}
          </div>
          ${extraContent}
          <p style="margin-top: 40px; font-weight: bold; color: #78716c;">Thank you for shopping with us!</p>
          <p style="font-size: 12px; color: #a8a29e; font-weight: bold; border-top: 2px dashed #F4E9E7; padding-top: 20px;">With love, <br/><span style="color: #DAADB0; font-size: 18px;">Koziza 💖</span></p>
        </div>
      `,
    };
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error("Failed to send status update email:", error);
  }
};

export const sendArtistWhatsAppNotification = async (orderId: string, amount: number, username: string, userEmail: string) => {
  try {
    const callMeBotApiKey = process.env.CALLMEBOT_API_KEY;
    const artistNumber = process.env.ARTIST_WHATSAPP_NUMBER || '+97433377691';

    if (!callMeBotApiKey) {
      console.warn("⚠️ CALLMEBOT_API_KEY missing in .env! Skipping WhatsApp notification.");
      return;
    }

    const message = `🚨 *NEW KOZIZA ORDER*\n\n*Order ID:* #${orderId.slice(-6)}\n*Amount:* ${amount} QR\n*Buyer:* ${username}\n*Email:* ${userEmail}\n\nPlease check your Fawran app to verify payment and update the status in the Admin Dashboard!`;

    // Using CallMeBot Free API
    const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(artistNumber)}&text=${encodeURIComponent(message)}&apikey=${callMeBotApiKey}`;

    const response = await fetch(url);
    if (!response.ok) {
      console.error("CallMeBot error:", await response.text());
    } else {
      console.log("WhatsApp notification sent via CallMeBot!");
    }
  } catch (error) {
    console.error("Failed to send WhatsApp notification via CallMeBot:", error);
  }
};

export const sendContactReplyEmail = async (userEmail: string, userName: string, replyText: string) => {
  try {
    const mailOptions = {
      from: `"Koziza" <${process.env.EMAIL_USER}>`,
      to: userEmail,
      subject: `Re: Your message to Koziza 💌`,
      html: `
        <div style="font-family: 'Courier New', monospace; max-width: 600px; margin: 0 auto; color: #57534e; text-align: left; background-color: #ffffff; padding: 40px; border: 2px dashed #DAADB0; border-radius: 20px;">
          <h2 style="color: #DAADB0; font-weight: 900; letter-spacing: 1px; font-size: 20px;">Hi ${userName}, 🍓</h2>
          <p style="font-size: 16px; margin-bottom: 20px;">Thank you for reaching out to me! Here is my reply:</p>
          <div style="background-color: #F4E9E7; padding: 20px; border-radius: 15px; margin-bottom: 30px;">
            <p style="margin: 0; font-size: 14px; font-weight: bold; color: #78716c; white-space: pre-wrap;">
              ${replyText}
            </p>
          </div>
          <p style="font-size: 12px; color: #a8a29e; font-weight: bold; border-top: 2px dashed #F4E9E7; padding-top: 20px;">With love, <br/><span style="color: #DAADB0; font-size: 18px;">Koziza 💖</span></p>
        </div>
      `,
    };
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error("Failed to send contact reply email:", error);
  }
};

export const sendCommissionStatusEmail = async (
  userEmail: string,
  userName: string,
  tier: string,
  status: string
) => {
  const artistWhatsApp = process.env.ARTIST_WHATSAPP_NUMBER || "+97433377691";
  const waNumber = artistWhatsApp.replace(/[^0-9]/g, "");

  const statusConfig: Record<string, { emoji: string; color: string; title: string; body: string }> = {
    Pending: {
      emoji: "⏳",
      color: "#a8a29e",
      title: "Commission Received!",
      body: `Your commission request for <b>${tier}</b> has been received and is in the queue. I'll review it shortly and get back to you!`,
    },
    Reviewing: {
      emoji: "🔍",
      color: "#93C5FD",
      title: "Your Commission is Being Reviewed",
      body: `I'm currently reviewing your <b>${tier}</b> commission request. I'll reach out soon with any questions or to confirm details.`,
    },
    Accepted: {
      emoji: "🎉",
      color: "#C0DBB8",
      title: "Commission Accepted!",
      body: `Your <b>${tier}</b> commission has been <b>accepted</b> — I'm so excited to work with you! 🌸
             <br/><br/>
             Please reach out on WhatsApp to discuss the details, payment, and timeline:
             <br/><br/>
             <a href="https://wa.me/${waNumber}"
                style="display:inline-block; background-color:#C0DBB8; color:white; padding:12px 28px; border-radius:20px; text-decoration:none; font-weight:900; font-size:15px; box-shadow:3px 3px 0px #DAADB0;">
               💬 Chat on WhatsApp
             </a>
             <br/><br/>
             <span style="font-size:13px; color:#78716c;">WhatsApp: <b>${artistWhatsApp}</b></span>`,
    },
    Declined: {
      emoji: "💔",
      color: "#DAADB0",
      title: "Commission Request Update",
      body: `Unfortunately, I'm unable to take on your <b>${tier}</b> commission at this time. This could be due to a full queue or the request not fitting my current work.
             <br/><br/>
             Please don't be discouraged — feel free to reach out again in the future! 🌸`,
    },
  };

  const cfg = statusConfig[status] || statusConfig["Pending"];

  try {
    const mailOptions = {
      from: `"Koziza" <${process.env.EMAIL_USER}>`,
      to: userEmail,
      subject: `Commission Update: ${cfg.title} ${cfg.emoji}`,
      html: `
        <div style="font-family: 'Courier New', monospace; max-width: 600px; margin: 0 auto; color: #57534e; text-align: center; background-color: #ffffff; padding: 40px; border: 2px dashed #DAADB0; border-radius: 20px;">
          <div style="background-color: #F4E9E7; border-radius: 50%; width: 80px; height: 80px; line-height: 80px; font-size: 40px; margin: 0 auto 20px auto;">${cfg.emoji}</div>
          <h2 style="color: #DAADB0; font-weight: 900; letter-spacing: 1px; font-size: 22px; margin-bottom: 6px;">Hi ${userName}! 🌸</h2>
          <h3 style="color: ${cfg.color}; font-weight: 900; font-size: 18px; margin-bottom: 20px;">${cfg.title}</h3>
          <div style="background-color: #F4E9E7; padding: 20px; border-radius: 15px; text-align: left; margin: 20px 0; font-size: 14px; line-height: 1.8;">
            ${cfg.body}
          </div>
          <div style="display:inline-block; background-color:${cfg.color}; color:white; padding:10px 24px; border-radius:20px; font-weight:900; font-size:13px; letter-spacing:1px; text-transform:uppercase; margin-bottom:30px; box-shadow:3px 3px 0px rgba(0,0,0,0.1);">
            Status: ${status}
          </div>
          <p style="font-size: 12px; color: #a8a29e; font-weight: bold; border-top: 2px dashed #F4E9E7; padding-top: 20px;">With love, <br/><span style="color: #DAADB0; font-size: 18px;">Koziza 💖</span></p>
        </div>
      `,
    };
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error("Failed to send commission status email:", error);
  }
};


