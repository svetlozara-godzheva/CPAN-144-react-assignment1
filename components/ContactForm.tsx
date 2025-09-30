import React, { useState } from "react";

export default function ContactForm() {
    const [nameError, setNameError] = useState("");
    const [nameValue, setNameValue] = useState("");

    const [emailError, setEmailError] = useState("");
    const [emailValue, setEmailValue] = useState("");
    const regex = new RegExp("[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$");

    const [messageError, setMessageError] = useState("");
    const [messageValue, setMessageValue] = useState("");

    const [formValue, setFormValue] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        let isFormValid = true;
        if (!nameValue) {
            setNameError("You should enter your name.");
            isFormValid = false;
        } else {
            setNameError("");
        }

        if (!emailValue) {
            setEmailError("You should enter an email.");
            isFormValid = false;
        } else if (!regex.test(emailValue)) {
            setEmailError("Invalid email address.");
            isFormValid = false;
        } else {
            setEmailError("");
        }

        if (!messageValue) {
            setMessageError("You should enter a message");
            isFormValid = false;
        }
        else {
            setMessageError("");
        }

        if (isFormValid) {
            setFormValue("Thank you for your message! I look forward to connecting with you!");
        }
    };

    return (
        <section className="contact" id="contact">
            <div className="contact-header">
                <h2>Contact Me</h2>
            </div>
            <div className="contact-container">
                <p>
                    Hi there! Thank you for visiting this site! If you want to send me a job offer
                    or just to say Hi, please feel free to fill the content form below.
                </p>
                <form action="#" method="post" id="contact-form">
                    <div className="form-field">
                        <label htmlFor="name">Name:</label>
                        <input type="text" name="name" id="name" onChange={(e) => setNameValue(e.target.value)} value={nameValue} />
                        <span className="error" id="name-error">{nameError}</span>
                    </div>
                    <div className="form-field">
                        <label htmlFor="email">Email:</label>
                        <input type="email" name="email" id="email" onChange={(e) => setEmailValue(e.target.value)} value={emailValue} />
                        <span className="error" id="email-error">{emailError}</span>
                    </div>
                    <div className="form-field">
                        <label htmlFor="message">Message:</label>
                        <textarea name="message" id="message" onChange={(e) => setMessageValue(e.target.value)} value={messageValue}></textarea>
                        <span className="error" id="message-error">{messageError}</span>
                    </div>
                    <button id="submit-btn" onClick={handleSubmit}>Submit</button>
                </form>
                <p id="greeting">{formValue}</p>
            </div>
        </section>
    );
}