const nodemailer = require("nodemailer");
const path = require("path");

// Transporter setup
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "priyansbhai250@gmail.com",
    pass: "gzujdwesawhvalyb",
  },
  tls: {
    rejectUnauthorized: false,
  },
});

// Generate OTP
const generateOtp = (length) => {
  let otp = "";
  for (let i = 0; i < length; i++) {
    otp += Math.floor(Math.random() * 10);
  }
  return otp;
};

// Send OTP Email
const sendOtpEmail = async (toEmail, otp, name = "User") => {
  try {
    await transporter.sendMail({
      from: `"MovieBook Support" <priyansbhai250@gmail.com>`,
      to: toEmail,
      subject: "Welcome to MovieBook – Verify Your OTP",
      html: `
      <div style="font-family: Arial, sans-serif;">
        <h2 style="color:#e50914;">Welcome to MovieBook 🎬</h2>

        <p>Hi <b>${name}</b>,</p>

        <p>We're happy to have you with us!  
        Please use the OTP below to verify your request:</p>

        <div style="
          font-size: 28px;
          font-weight: bold;
          letter-spacing: 5px;
          color: #000;
          background: #f4f4f4;
          padding: 15px;
          width: fit-content;
        ">
          ${otp}
        </div>

        <p style="margin-top: 20px;">
          This OTP is valid for <b>10 minutes</b>.
        </p>

        <p class="small-text">
          If you did not request this, please ignore this email.
        </p>

        <br>
        <p>Thanks,<br><b>MovieBook Team 🎬</b></p>
      </div>
    `,
    });
    console.log("✅ OTP email sent");
  } catch (err) {
    console.log("❌ OTP email error:", err.message);
  }
};

// Send Booking Email
const sendBookingEmail = async (toEmail, booking) => {
  try {
    console.log("Sending booking email to:", toEmail);

    const mailOptions = {
      from: `"MovieBook 🎬" <priyansbhai250@gmail.com>`,
      to: toEmail,
      subject: "🎟️ Ticket Confirmed – MovieBook",
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1); border: 1px solid #e0e0e0;">
          
          <!-- Header Image (Poster) -->
          <div style="width: 100%; height: 300px; overflow: hidden; background-color: #000;">
            <img src="cid:moviePoster" alt="${booking.movieName}" style="width: 100%; height: 100%; object-fit: cover; opacity: 0.9;">
          </div>

          <!-- Content Body -->
          <div style="padding: 24px; text-align: center;">
            <h2 style="color: #e50914; margin: 0 0 10px; font-size: 24px;">Ticket Confirmed! 🎉</h2>
            <p style="color: #555; font-size: 16px; margin: 0 0 20px;">Get ready for an amazing movie experience.</p>

            <!-- Movie Details Card -->
            <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; text-align: left; border-left: 5px solid #e50914;">
              <h3 style="margin: 0 0 15px; color: #333; font-size: 20px;">${booking.movieName}</h3>
              
              <p style="margin: 5px 0; font-size: 14px; color: #555;">
                <strong>📍 Theater:</strong> ${booking.theaterName}
              </p>
              <p style="margin: 5px 0; font-size: 14px; color: #555;">
                <strong>📅 Date:</strong> ${booking.showDate}
              </p>
              <p style="margin: 5px 0; font-size: 14px; color: #555;">
                <strong>⏰ Time:</strong> ${booking.showTime}
              </p>
              <p style="margin: 5px 0; font-size: 14px; color: #555;">
                <strong>💺 Seats:</strong> <span style="background-color: #e50914; color: #fff; padding: 2px 6px; border-radius: 4px; font-weight: bold;">${Array.isArray(booking.seats) ? booking.seats.join(", ") : booking.seats}</span>
              </p>
              <p style="margin: 15px 0 0; font-size: 18px; color: #000; font-weight: bold; border-top: 1px solid #ddd; padding-top: 10px;">
                Total Price: ₹${booking.price}
              </p>
            </div>

            <br>
            <a href="http://localhost:3000/mybookings" style="display: inline-block; background-color: #e50914; color: #ffffff; text-decoration: none; padding: 12px 24px; font-size: 16px; border-radius: 6px; font-weight: bold;">View Booking</a>
          </div>

          <!-- Footer -->
          <div style="background-color: #1a1a1a; color: #888; padding: 15px; text-align: center; font-size: 12px;">
            <p style="margin: 0;">&copy; ${new Date().getFullYear()} MovieBook. All rights reserved.</p>
            <p style="margin: 5px 0;">Need help? Contact support@moviebook.com</p>
          </div>
        </div>
      `,
    };

    if (booking.poster) {
      // Assuming booking.poster is something like "/uploads/image.jpg"
      const posterPath = path.join(__dirname, "../public", booking.poster);
      mailOptions.attachments = [{
        filename: "poster.jpg",
        path: posterPath,
        cid: "moviePoster"
      }];
    }

    await transporter.sendMail(mailOptions);
    console.log("✅ Booking email sent");
  } catch (err) {
    console.log("❌ Booking email error:", err.message);
  }
};

// Send Cancellation Email
const sendCancellationEmail = async (toEmail, data) => {
  try {
    const mailOptions = {
      from: `"MovieBook 🎬" <priyansbhai250@gmail.com>`,
      to: toEmail,
      subject: "Ticket Cancelled",
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1); border: 1px solid #e0e0e0;">
          
          <!-- Header Image (Poster) -->
          <div style="width: 100%; height: 300px; overflow: hidden; background-color: #000;">
            <img src="cid:moviePoster" alt="${data.movieName}" style="width: 100%; height: 100%; object-fit: cover; opacity: 0.9;">
          </div>

          <!-- Content Body -->
          <div style="padding: 24px; text-align: center;">
            <h2 style="color: #d32f2f; margin: 0 0 10px; font-size: 24px;">Ticket Cancelled ❌</h2>
            <p style="color: #555; font-size: 16px; margin: 0 0 20px;">Your ticket has been cancelled successfully.</p>

            <!-- Movie Details Card -->
            <div style="background-color: #fff0f0; padding: 20px; border-radius: 8px; text-align: left; border-left: 5px solid #d32f2f;">
              <h3 style="margin: 0 0 15px; color: #333; font-size: 20px;">${data.movieName}</h3>
              
              <p style="margin: 5px 0; font-size: 14px; color: #555;">
                <strong>📍 Theater:</strong> ${data.theaterName}
              </p>
              <p style="margin: 5px 0; font-size: 14px; color: #555;">
                <strong>📅 Date:</strong> ${data.showDate}
              </p>
              <p style="margin: 5px 0; font-size: 14px; color: #555;">
                <strong>⏰ Time:</strong> ${data.showTime}
              </p>
               <p style="margin: 5px 0; font-size: 14px; color: #555;">
                <strong>💺 Seats:</strong> <span style="background-color: #777; color: #fff; padding: 2px 6px; border-radius: 4px; font-weight: bold;">${Array.isArray(data.seats) ? data.seats.join(", ") : data.seats}</span>
              </p>
              <p style="margin: 15px 0 0; font-size: 18px; color: #000; font-weight: bold; border-top: 1px solid #f2cfcf; padding-top: 10px;">
                Refund Amount: ₹${data.price}
              </p>
            </div>

            <br>
            <a href="http://localhost:3000/mybookings" style="display: inline-block; background-color: #555; color: #ffffff; text-decoration: none; padding: 12px 24px; font-size: 16px; border-radius: 6px; font-weight: bold;">Go to My Bookings</a>
          </div>

          <!-- Footer -->
          <div style="background-color: #1a1a1a; color: #888; padding: 15px; text-align: center; font-size: 12px;">
            <p style="margin: 0;">&copy; ${new Date().getFullYear()} MovieBook. All rights reserved.</p>
            <p style="margin: 5px 0;">Need help? Contact support@moviebook.com</p>
          </div>
        </div>
      `
    };

    if (data.poster) {
      // Assuming data.poster is something like "/uploads/image.jpg"
      const posterPath = path.join(__dirname, "../public", data.poster);
      mailOptions.attachments = [{
        filename: "poster.jpg",
        path: posterPath,
        cid: "moviePoster"
      }];
    }

    await transporter.sendMail(mailOptions);
    console.log("✅ Cancellation email sent");
  } catch (err) {
    console.log("❌ Cancellation email error:", err.message);
  }
};

module.exports = {
  sendOtpEmail,
  generateOtp,
  sendBookingEmail,
  sendCancellationEmail
};