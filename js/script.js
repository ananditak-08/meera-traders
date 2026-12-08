const toggle = document.getElementById("languageToggle");

let tamil = false;

toggle.addEventListener("click", function() {

    if (!tamil) {

        document.getElementById("hero-title").innerText =
        "24 ஆண்டுகளாக தரமான அரிசி விநியோகம்";

        document.getElementById("hero-subtitle").innerText =
        "மதுரை முழுவதும் சில்லறை மற்றும் மொத்த விற்பனையாளர்களுக்கு சேவை";

        document.getElementById("about-heading").innerText =
        "எங்களை பற்றி";

        document.getElementById("about-text").innerText =
        "மீரா டிரேடர்ஸ் 24 ஆண்டுகள் அனுபவம் கொண்ட அரிசி வர்த்தக நிறுவனம். நம்பகமான சப்ளையர்களிடமிருந்து தரமான அரிசியை வாங்கி மதுரையில் உள்ள சில்லறை மற்றும் மொத்த விற்பனையாளர்களுக்கு வழங்குகிறோம்.";

        document.getElementById("products-heading").innerText =
        "அரிசி வகைகள்";

        document.getElementById("why-heading").innerText =
        "எங்களை ஏன் தேர்வு செய்ய வேண்டும்";

        document.getElementById("contact-heading").innerText =
        "எங்களை தொடர்பு கொள்ள";

        toggle.innerText = "English";

        tamil = true;
    }

    else {

        document.getElementById("hero-title").innerText =
        "Quality Rice, Trusted Supply for 24 Years";

        document.getElementById("hero-subtitle").innerText =
        "Serving Retailers and Wholesalers Across Madurai";

        document.getElementById("about-heading").innerText =
        "About Us";

        document.getElementById("about-text").innerText =
        "MeeRa Traders is a rice trading business with 24 years of experience. We purchase quality rice from trusted suppliers and provide carefully selected rice varieties to retailers and wholesalers across Madurai. Our focus on quality inspection, trusted supplier relationships and customer satisfaction has helped us build long-term relationships in the rice trade.";

        document.getElementById("products-heading").innerText =
        "Rice Varieties";

        document.getElementById("why-heading").innerText =
        "Why Choose Us";

        document.getElementById("contact-heading").innerText =
        "Contact Us";

        toggle.innerText = "தமிழ்";

        tamil = false;
    }

});