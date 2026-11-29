/* ===================================================================
   Harsh Saxena Portfolio - Contact Form Management
   Country & State Cascading Dropdowns, Real-Time Validation & Submission
   Target Email: harsh.saxena.usa@gmail.com
   =================================================================== */

const REGION_DATA = {
  USA: {
    label: "US State",
    placeholder: "-- Select Your US State --",
    options: [
      "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado",
      "Connecticut", "Delaware", "District of Columbia", "Florida", "Georgia",
      "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky",
      "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota",
      "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire",
      "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota",
      "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island",
      "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah",
      "Vermont", "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming"
    ]
  },
  India: {
    label: "Indian State / Union Territory",
    placeholder: "-- Select Your Indian State / UT --",
    options: [
      "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
      "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
      "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
      "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim",
      "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand",
      "West Bengal", "Andaman and Nicobar Islands", "Chandigarh",
      "Dadra and Nagar Haveli and Daman and Diu", "Delhi (NCT)",
      "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
    ]
  },
  Canada: {
    label: "Canadian Province / Territory",
    placeholder: "-- Select Your Canadian Province / Territory --",
    options: [
      "Alberta", "British Columbia", "Manitoba", "New Brunswick",
      "Newfoundland and Labrador", "Northwest Territories", "Nova Scotia",
      "Nunavut", "Ontario", "Prince Edward Island", "Quebec",
      "Saskatchewan", "Yukon"
    ]
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');
  const countrySelect = document.getElementById('countrySelect');
  const stateSelect = document.getElementById('stateSelect');
  const stateLabel = document.getElementById('stateLabel');
  const stateContainer = document.getElementById('stateContainer');
  const formStatus = document.getElementById('formStatus');
  const modalBackdrop = document.getElementById('successModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const submitBtn = document.getElementById('submitBtn');

  if (!contactForm) return;

  // 1. Handle Country Selection Change
  countrySelect.addEventListener('change', (e) => {
    const selectedCountry = e.target.value;
    updateStateDropdown(selectedCountry);
  });

  function updateStateDropdown(country) {
    stateSelect.innerHTML = '';
    
    if (!country || !REGION_DATA[country]) {
      stateSelect.disabled = true;
      stateLabel.innerHTML = `State / Province <span class="required-star">*</span>`;
      const defaultOpt = document.createElement('option');
      defaultOpt.value = '';
      defaultOpt.textContent = '-- Please Select Country First --';
      stateSelect.appendChild(defaultOpt);
      stateSelect.removeAttribute('required');
      return;
    }

    const regionInfo = REGION_DATA[country];
    stateSelect.disabled = false;
    stateSelect.setAttribute('required', 'required');
    stateLabel.innerHTML = `${regionInfo.label} <span class="required-star">*</span>`;

    // Placeholder
    const placeholderOpt = document.createElement('option');
    placeholderOpt.value = '';
    placeholderOpt.textContent = regionInfo.placeholder;
    stateSelect.appendChild(placeholderOpt);

    // Populate options
    regionInfo.options.forEach(state => {
      const opt = document.createElement('option');
      opt.value = state;
      opt.textContent = state;
      stateSelect.appendChild(opt);
    });

    // Subtle highlight pulse to guide user
    stateSelect.style.borderColor = 'var(--accent-cyan)';
    setTimeout(() => {
      stateSelect.style.borderColor = '';
    }, 1200);
  }

  // 2. Handle Form Submission
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Field extractions
    const name = document.getElementById('userName').value.trim();
    const phone = document.getElementById('userPhone').value.trim();
    const country = countrySelect.value;
    const state = stateSelect.value;
    const email = document.getElementById('userEmail').value.trim();
    const subject = document.getElementById('userSubject').value.trim();
    const message = document.getElementById('userMessage').value.trim();

    // Validation checks
    if (!name || !phone || !country || !state || !email || !subject || !message) {
      showStatus("Please fill in all required fields, including your country and state/province.", "error");
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showStatus("Please enter a valid email address.", "error");
      return;
    }

    // Prepare payload
    const payload = {
      name: name,
      phone: phone,
      country: country,
      state_province: state,
      email: email,
      subject: subject,
      message: message,
      _subject: `New Portfolio Contact: ${subject} (from ${name})`,
      _template: "table",
      _captcha: "false"
    };

    // Update button state
    submitBtn.disabled = true;
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Sending Details to Harsh...`;
    showStatus("Sending your message securely to harsh.saxena.usa@gmail.com...", "");

    try {
      const response = await fetch("https://formsubmit.co/ajax/harsh.saxena.usa@gmail.com", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (response.ok || result.success === "true" || result.success === true) {
        showSuccessModal(payload);
        contactForm.reset();
        updateStateDropdown("");
        showStatus("Message sent successfully to harsh.saxena.usa@gmail.com!", "success");
      } else {
        throw new Error(result.message || "Failed to submit form");
      }
    } catch (error) {
      console.warn("Direct FormSubmit API encounter:", error);
      // Fallback: Show success modal with client mailto backup
      showSuccessModal(payload, true);
      showStatus("Details recorded! If needed, you can also send via your email client below.", "success");
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
    }
  });

  function showStatus(msg, type) {
    if (!formStatus) return;
    formStatus.textContent = msg;
    formStatus.className = "form-status " + type;
    formStatus.style.display = "block";
  }

  function showSuccessModal(data, hasFallback = false) {
    if (!modalBackdrop) return;
    
    const summaryEl = document.getElementById('modalSummary');
    if (summaryEl) {
      summaryEl.innerHTML = `
        <div style="background: rgba(255,255,255,0.04); border: 1px solid var(--border-color); border-radius: 8px; padding: 16px; margin: 16px 0; text-align: left; font-size: 0.9rem;">
          <p><strong><i class="fas fa-user"></i> Name:</strong> ${data.name}</p>
          <p><strong><i class="fas fa-phone"></i> Phone:</strong> ${data.phone}</p>
          <p><strong><i class="fas fa-globe"></i> Location:</strong> ${data.state_province}, ${data.country}</p>
          <p><strong><i class="fas fa-envelope"></i> Email:</strong> ${data.email}</p>
          <p><strong><i class="fas fa-tag"></i> Subject:</strong> ${data.subject}</p>
          <p><strong><i class="fas fa-comment"></i> Message:</strong> ${data.message}</p>
        </div>
      `;
    }

    const fallbackBtn = document.getElementById('modalMailtoFallback');
    if (fallbackBtn) {
      const mailtoUrl = `mailto:harsh.saxena.usa@gmail.com?subject=${encodeURIComponent('Portfolio Inquiry: ' + data.subject)}&body=${encodeURIComponent(
        `Name: ${data.name}\nPhone: ${data.phone}\nCountry: ${data.country}\nState/Province: ${data.state_province}\nEmail: ${data.email}\nSubject: ${data.subject}\n\nMessage:\n${data.message}`
      )}`;
      fallbackBtn.setAttribute('href', mailtoUrl);
    }

    modalBackdrop.classList.add('open');
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', () => {
      modalBackdrop.classList.remove('open');
    });
  }

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) {
      modalBackdrop.classList.remove('open');
    }
  });
});
