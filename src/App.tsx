
import { useEffect, useState } from "react";
import "./App.css";

import invitationCover from "./assets/wedding-invitation-cover.png";
import weddingBackground from "./assets/wedding-background.png";
import welcomeFrame from "./assets/wedding-welcome-frame.webp";
import floralDecoration from "./assets/floral-decoration.png";

function App() {
    const [showWelcome, setShowWelcome] = useState(false);
    const [showDetails, setShowDetails] = useState(false);

    const [showFamily, setShowFamily] = useState(false);
    const [showBrideFamily, setShowBrideFamily] = useState(false);

    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    useEffect(() => {
        const weddingDate = new Date(
            "2027-01-10T11:30:00+05:30"
        ).getTime();

        const updateCountdown = () => {
            const difference = Math.max(
                weddingDate - Date.now(),
                0
            );

            setTimeLeft({
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / (1000 * 60)) % 60),
                seconds: Math.floor((difference / 1000) % 60)
            });
        };

        updateCountdown();

        const timer = window.setInterval(updateCountdown, 1000);

        return () => window.clearInterval(timer);
    }, []);

    const openCalendar = () => {
        const calendarUrl =
            "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Wedding%20of%20Shaik%20Mohammad%20Ali%20%26%20Shaik%20Mubeena&dates=20270110T113000/20270110T140000&ctz=Asia%2FKolkata&details=Nikah%2011%3A30%20AM%20%7C%20Walima%20Dawat%201%3A30%20PM";

        window.open(calendarUrl, "_blank");
    };

    return (
        <main className="invitation-page">

            {!showWelcome ? (
                <>
                    <div
                        className="page-background"
                        style={{
                            backgroundImage: `url(${weddingBackground})`
                        }}
                    />

                    <div className="background-overlay" />

                    <button
                        className="cover-button"
                        onClick={() => setShowWelcome(true)}
                        aria-label="Open wedding invitation"
                    >
                        <img
                            src={invitationCover}
                            alt="Wedding invitation of Shaik Mohammad Ali and Shaik Mubeena"
                            className="invitation-cover"
                        />
                    </button>
                </>
            ) : showBrideFamily ? (
                /* Bride's Family Screen */
                <div className="welcome-screen">
                    <div
                        className="welcome-frame"
                        style={{
                            backgroundImage: `url(${welcomeFrame})`
                        }}
                    >
                        <section className="welcome-content paper-page">
                            <img
                                src={floralDecoration}
                                alt=""
                                aria-hidden="true"
                                className="floral-decoration"
                            />

                            <p className="bismillah" lang="ar" dir="rtl">
                                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                            </p>

                            <div className="gold-divider" />

                            <h1 className="welcome-heading">
                                The Bride's Family
                            </h1>

                            <h2 className="couple-names">
                                Mubeena's Family
                            </h2>

                            <div className="gold-divider" />

                            <p className="welcome-message">
                                With love, respect and gratitude, we
                                celebrate the family whose blessings
                                make this special occasion meaningful.
                            </p>

                            <div className="gold-divider" />

                            <div className="family-navigation">
                                <button
                                    className="family-nav-button"
                                    onClick={() => {
                                        setShowBrideFamily(false);
                                        setShowFamily(true);
                                    }}
                                >
                                    ← Groom's Family
                                </button>

                                <button
                                    className="family-nav-button"
                                    onClick={() => {
                                        setShowBrideFamily(false);
                                        setShowFamily(false);
                                    }}
                                >
                                    Back to Welcome
                                </button>
                            </div>
                        </section>
                    </div>
                </div>
            ) : showFamily ? (
                /* Groom's Family Screen */
                <div className="welcome-screen">
                    <div
                        className="welcome-frame"
                        style={{
                            backgroundImage: `url(${welcomeFrame})`
                        }}
                    >
                        <section className="welcome-content paper-page">

                            <img
                                src={floralDecoration}
                                alt=""
                                aria-hidden="true"
                                className="floral-decoration"
                            />

                            <p className="bismillah" lang="ar" dir="rtl">
                                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                            </p>

                            <div className="gold-divider" />

                            <h1 className="welcome-heading">
                                The Groom's Family
                            </h1>

                            <h2 className="couple-names">
                                Ali's Family
                            </h2>

                            <div className="gold-divider" />


                            {/* PARENTS */}
                            <div className="family-section">
                                <h2 className="family-section-title">The Parents</h2>
                                <p className="family-section-intro">
                                    The foundation of our family, whose endless love,
                                    sacrifices and prayers have shaped our lives.
                                </p>

                                <div className="parents-container">
                                    <div className="family-member parent-card">
                                        <span>BELOVED FATHER</span>
                                        <h3>Shaik Khasim</h3>
                                    </div>
                                    <div className="family-member parent-card">
                                        <span>BELOVED MOTHER</span>
                                        <h3>Shaik Mabunnisa</h3>
                                    </div>
                                </div>
                            </div>

                            <div className="gold-divider" />

                            {/* BROTHERS AND SISTERS */}
                            <div className="family-section">
                                <h2 className="family-section-title">My Brothers & Sisters</h2>
                                <p className="family-section-intro">
                                    Lifelong companions, sharing childhood memories,
                                    unconditional love and an unbreakable bond.
                                </p>

                                <div className="family-members-grid">
                                    <div className="family-member">
                                        <h3>Shaik Jakeer</h3>
                                        <span>Elder Brother</span>
                                    </div>
                                    <div className="family-member">
                                        <h3>Shaik Fareed</h3>
                                        <span>Brother</span>
                                    </div>
                                    <div className="family-member">
                                        <h3>Shaik Rabiya</h3>
                                        <span>Beloved Sister</span>
                                    </div>
                                    <div className="family-member">
                                        <h3>Shaik Jaffer</h3>
                                        <span>Brother</span>
                                    </div>
                                </div>

                                <div className="groom-highlight">
                                    <h2>Shaik Mohammad Ali</h2>
                                    <span>The Groom</span>
                                </div>
                            </div>

                            <div className="gold-divider" />

                            {/* UNCLE AND AUNTY */}
                            <div className="family-section">
                                <h2 className="family-section-title">Uncle & Aunty</h2>
                                <p className="family-section-intro">
                                    Their affection, guidance and blessings hold
                                    a special place in our family.
                                </p>

                                <div className="parents-container">
                                    <div className="family-member parent-card">
                                        <span>UNCLE</span>
                                        <h3>Shaik Rasool</h3>
                                    </div>
                                    <div className="family-member parent-card">
                                        <span>AUNTY</span>
                                        <h3>Shaik Ghousia</h3>
                                    </div>
                                </div>

                                <h3 className="family-subheading">Their Beloved Children</h3>

                                <div className="family-members-grid">
                                    <div className="family-member">
                                        <h3>Shaik Abbas</h3>
                                        <span>Eldest Son</span>
                                    </div>
                                    <div className="family-member">
                                        <h3>Shaik Asif</h3>
                                        <span>Second Son</span>
                                    </div>
                                    <div className="family-member">
                                        <h3>Shaik Apsana</h3>
                                        <span>Youngest Daughter</span>
                                    </div>
                                </div>
                            </div>

                            <div className="gold-divider" />

                            {/* MATERNAL UNCLE AND AUNTY */}
                            <div className="family-section">
                                <h2 className="family-section-title">Mama & Mami</h2>
                                <p className="family-section-intro">
                                    A beautiful connection through our mother's family,
                                    filled with affection, care and cherished memories.
                                </p>

                                <div className="parents-container">
                                    <div className="family-member parent-card">
                                        <span>MAMA · MATERNAL UNCLE</span>
                                        <h3>Shaik Jaffer Sadak</h3>
                                    </div>
                                    <div className="family-member parent-card">
                                        <span>MAMI · MATERNAL AUNT</span>
                                        <h3>Shaik Mubeena</h3>
                                    </div>
                                </div>

                                <h3 className="family-subheading">Their Beloved Children</h3>

                                <div className="family-members-grid">
                                    <div className="family-member">
                                        <h3>Shaik Mohammad Hussain</h3>
                                        <span>Eldest Son</span>
                                    </div>
                                    <div className="family-member">
                                        <h3>Shaik Sana</h3>
                                        <span>Only Daughter</span>
                                    </div>
                                    <div className="family-member">
                                        <h3>Shaik Nayeem</h3>
                                        <span>Second Son</span>
                                    </div>
                                    <div className="family-member">
                                        <h3>Shaik Osman</h3>
                                        <span>Youngest Son</span>
                                    </div>
                                </div>
                            </div>

                            <div className="gold-divider" />

                            {/* SISTER AND BROTHER-IN-LAW */}
                            <div className="family-section">
                                <h2 className="family-section-title">
                                    Sister & Brother-in-law
                                </h2>
                                <p className="family-section-intro">
                                    A beautiful partnership built on love and togetherness,
                                    blessed with three wonderful sons.
                                </p>

                                <div className="sister-couple-card">
                                    <span>BELOVED SISTER</span>
                                    <h3>Shaik Rabiya</h3>
                                    <div className="couple-heart">♡</div>
                                    <span>BROTHER-IN-LAW · JIJU</span>
                                    <h3>Chouduru Ali Ahemed</h3>
                                    <p>A loving husband and wife</p>
                                </div>

                                <h3 className="family-subheading">Their Three Beloved Sons</h3>

                                <div className="family-members-grid">
                                    <div className="family-member">
                                        <h3>Chouduru Mohammad Muzammil</h3>
                                        <span>Eldest Son · Our Nephew</span>
                                    </div>
                                    <div className="family-member">
                                        <h3>Chouduru Mohammad Muzahid</h3>
                                        <span>Second Son · Our Nephew</span>
                                    </div>
                                    <div className="family-member">
                                        <h3>Chouduru Ayyan</h3>
                                        <span>Youngest Son · Our Nephew</span>
                                    </div>
                                </div>
                            </div>

                            <div className="gold-divider" />

                            {/* FAMILY BLESSING */}

                            <div className="family-blessing" lang="ur" dir="rtl">
                                <h2>ہمارے خاندان کا پیغام</h2>

                                <p className="family-blessing-urdu">
                                    ہر رشتہ قیمتی ہے، ہر نسل اپنے ساتھ خوبصورت یادیں
                                    لے کر آتی ہے، اور ہر پیارا انسان ہمارے خاندان
                                    کو مکمل بناتا ہے۔
                                </p>

                                <div className="gold-divider" />

                                <p className="family-blessing-urdu">
                                    ہم اللہ تعالیٰ سے دعا کرتے ہیں کہ وہ ہمارے والدین
                                    اور بزرگوں کو صحت و عافیت عطا فرمائے، ہمارے
                                    بھائیوں اور بہنوں کو کامیابی و ہدایت سے نوازے،
                                    ہمارے بچوں کی حفاظت فرمائے، اور ہمارے پورے
                                    خاندان میں محبت، ایمان، امن اور خوشیاں ہمیشہ
                                    قائم رکھے۔
                                </p>

                                <span>آمین یا رب العالمین</span>
                            </div>


                            <div className="gold-divider" />


                            <div className="gold-divider" />

                            <div className="family-navigation">

                                <button
                                    className="family-nav-button"
                                    onClick={() => setShowFamily(false)}
                                >
                                    <span className="nav-icon">⌂</span>
                                    <span>← Back to Welcome</span>
                                </button>

                                <button
                                    className="family-nav-button"
                                    onClick={() => {
                                        setShowFamily(false);
                                        setShowBrideFamily(true);
                                    }}
                                >
                                    <span className="nav-icon">♧</span>
                                    <span>Bride's Family →</span>
                                </button>

                            </div>

                        </section>
                    </div>
                </div>
            ) : !showDetails ? (
                /* Welcome Screen */
                <div className="welcome-screen">

                    <div className="welcome-frame family-page-frame">
                        <section className="welcome-content">

                            <img
                                src={floralDecoration}
                                alt=""
                                aria-hidden="true"
                                className="floral-decoration"
                            />

                            <p className="bismillah" lang="ar" dir="rtl">
                                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                            </p>

                            <div className="gold-divider" />

                            <h1 className="welcome-greeting">
                                Assalamu Alaikum wa Rahmatullahi wa Barakatuh
                            </h1>

                            <h2 className="welcome-heading">
                                A Warm Welcome to Our Wedding Celebration
                            </h2>

                            <div className="gold-divider" />

                            <p>
                                With immense happiness and gratitude to
                                Almighty Allah, we,{" "}
                                <strong>Shaik Mohammad Ali &amp; Shaik Mubeena</strong>,
                                warmly welcome you to celebrate one of the
                                most beautiful and blessed moments of our lives.
                            </p>

                            <p className="welcome-urdu" lang="ur" dir="rtl">
                                آپ کی آمد سے محفل میں اجالا ہو گیا
                                <br />
                                جیسے ہر اک سمت خوشیوں کا سویرا ہو گیا
                            </p>

                            <div className="gold-divider" />

                            <p>
                                As we begin this beautiful new journey together,
                                we look forward to celebrating with you and
                                creating memories that we will cherish forever.
                            </p>

                            <p>
                                May Allah bless our marriage with endless love,
                                happiness, understanding and barakah. May He
                                bless you and your family with good health,
                                peace and countless blessings.
                            </p>

                            <div className="closing-message">
                                With love, respect and heartfelt duas,
                            </div>

                            <h2 className="couple-names">
                                <span className="groom-name">Shaik Mohammad Ali</span>
                                <span className="names-ampersand">&amp;</span>
                                <span className="bride-name">Shaik Mubeena</span>
                            </h2>

                            <div className="heart-divider">✦</div>

                            <p className="final-message">
                                Your presence will make our celebration truly
                                special. We look forward to welcoming you!
                            </p>

                            <div className="welcome-navigation">

                                <button
                                    className="welcome-nav-button"
                                    onClick={() => {
                                        setShowFamily(true);
                                    }}
                                >
                                    <span>✦</span>
                                    About Our Families
                                </button>

                                <button
                                    className="welcome-nav-button"
                                    onClick={() => setShowDetails(true)}
                                >
                                    <span>✧</span>
                                    Venue
                                </button>

                                <button
                                    className="welcome-nav-button"
                                    onClick={() => setShowDetails(true)}
                                >
                                    <span>✦</span>
                                    Wedding Date
                                </button>

                            </div>

                        </section>
                    </div>
                </div>
            ) : (
                /* Wedding Details Screen */
                <div className="welcome-screen">

                    <div
                        className="welcome-frame"
                        style={{
                            backgroundImage: `url(${welcomeFrame})`
                        }}
                    >
                        <section className="welcome-content">

                            <img
                                src={floralDecoration}
                                alt=""
                                aria-hidden="true"
                                className="floral-decoration"
                            />

                            <p className="bismillah" lang="ar" dir="rtl">
                                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                            </p>

                            <div className="gold-divider" />

                            <h1 className="welcome-greeting">
                                Our Wedding Celebration
                            </h1>

                            <h2 className="couple-names">
                                <span className="groom-name">Shaik Mohammad Ali</span>
                                <span className="names-ampersand">&amp;</span>
                                <span className="bride-name">Shaik Mubeena</span>
                            </h2>

                            <div className="gold-divider" />

                            <h2 className="welcome-heading">
                                Wedding Date
                            </h2>

                            <p className="event-date">
                                Sunday, 10 January 2027
                            </p>

                            <div className="gold-divider" />

                            <h2 className="welcome-heading">
                                Wedding Events
                            </h2>

                            <div className="events-container">

                                <div className="event-card">
                                    <span className="event-icon">✦</span>
                                    <h3>Nikah</h3>
                                    <p className="event-time">11:30 AM</p>
                                    <p className="event-date">Sunday, 10 January</p>
                                    <div className="event-card-divider" />

                                    <p className="event-address">
                                        Mohammadiya Masjid,
                                        Dastagirpet, Proddatur
                                    </p>
                                </div>

                                <div className="event-card">
                                    <span className="event-icon">✦</span>
                                    <h3>Nikah &amp; Walima Dawat</h3>
                                    <p className="event-time">1:30 PM</p>
                                    <p className="event-date">Sunday, 10 January</p>
                                    <div className="event-card-divider" />

                                    <p className="event-address">
                                        International Function Hall,
                                        Proddatur
                                    </p>
                                </div>

                            </div>

                            <div className="gold-divider" />

                            <h2 className="welcome-heading">
                                Countdown Begins
                            </h2>

                            <div className="countdown-container">

                                <div className="countdown-item">
                                    <strong>{timeLeft.days}</strong>
                                    <span>Days</span>
                                </div>

                                <div className="countdown-item">
                                    <strong>
                                        {String(timeLeft.hours).padStart(2, "0")}
                                    </strong>
                                    <span>Hours</span>
                                </div>

                                <div className="countdown-item">
                                    <strong>
                                        {String(timeLeft.minutes).padStart(2, "0")}
                                    </strong>
                                    <span>Minutes</span>
                                </div>

                                <div className="countdown-item">
                                    <strong>
                                        {String(timeLeft.seconds).padStart(2, "0")}
                                    </strong>
                                    <span>Seconds</span>
                                </div>

                            </div>

                            <div className="gold-divider" />

                            <button
                                className="details-button"
                                onClick={openCalendar}
                            >
                                Add to Calendar
                            </button>

                            <div className="heart-divider">✦</div>

                            <button
                                className="details-button"
                                onClick={() => setShowDetails(false)}
                            >
                                Back to Welcome
                            </button>

                        </section>
                    </div>
                </div>
            )}

        </main>
    );
}

export default App;
