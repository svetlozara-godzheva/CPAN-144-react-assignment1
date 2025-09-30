import React from "react";

export default function AboutMe({ aboutMe }: AboutMeProps) {
    return (
        <div>
            <section className="about" id="about">
                <div className="about-header">
                    <h2>About Me</h2>
                </div>
                <div className="about-container">
                    <div className="about-left">
                        <img src="stock.jpg" alt="This is a stock photo from adobe stocks" />
                    </div>
                    <div className="about-right">
                        <p> {aboutMe} </p>
                    </div>
                </div>
            </section>
        </div>
    );
}