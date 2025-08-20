// --- DOM Element References ---
const termsBox = document.getElementById('terms-box');
const agreeCheckbox = document.getElementById('agree-checkbox');
const continueBtn = document.getElementById('continue-btn');
const successModal = document.getElementById('success-modal');
const closeSuccessModalBtn = document.getElementById('close-success-modal-btn');
const timeWastedSpan = document.getElementById('time-wasted');

// --- Dark Mode Logic ---
const darkModeToggle = document.getElementById('darkModeToggle');
const htmlElement = document.documentElement;
const toggleBall = document.getElementById('toggleBall');
const sunIcon = document.getElementById('sunIcon');
const moonIcon = document.getElementById('moonIcon');

function setTheme(isDark) {
    if (isDark) {
        htmlElement.classList.add('dark');
        toggleBall.style.transform = 'translateX(24px)';
        sunIcon.classList.add('hidden');
        moonIcon.classList.remove('hidden');
        localStorage.setItem('theme', 'dark');
    } else {
        htmlElement.classList.remove('dark');
        toggleBall.style.transform = 'translateX(0)';
        sunIcon.classList.remove('hidden');
        moonIcon.classList.add('hidden');
        localStorage.setItem('theme', 'light');
    }
}

const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const savedTheme = localStorage.getItem('theme');
const initialThemeIsDark = savedTheme === 'dark' || (savedTheme === null && prefersDark);
setTheme(initialThemeIsDark);
darkModeToggle.checked = initialThemeIsDark;
darkModeToggle.addEventListener('change', () => setTheme(darkModeToggle.checked));

// --- Prank Logic ---
let startTime = null;
let currentTermIndex = 0;
const terms = [
    "1. General Terms: By checking this box, you agree to our standard terms of service, privacy policy, and data usage agreement. This includes the use of cookies for analytics and personalized content. You also acknowledge that you are at least 18 years of age or have obtained parental consent.",
    "2. Data & Privacy Addendum: You consent to the collection, processing, and sharing of your anonymous usage data with our trusted third-party partners for service improvement, market research, and targeted advertising purposes as outlined in section 7b of our privacy policy.",
    "3. Dispute Resolution: You agree that any and all disputes, claims, or controversies arising out of or relating to this agreement shall be resolved by binding arbitration. You hereby waive your right to a trial by jury and to participate in any class-action lawsuit.",
    "4. Intellectual Property: You grant the company a worldwide, non-exclusive, royalty-free, perpetual, and irrevocable license to use, reproduce, modify, adapt, publish, and display any content you submit or create through the service for any purpose.",
    "5. Service Modifications & Updates: We reserve the right to modify or discontinue the service, or any features or portions thereof, without prior notice. You agree that we will not be liable for any modification, suspension, or discontinuance of the service.",
    "6. User Conduct & Responsibilities: You agree to comply with all applicable laws and regulations in your use of the service and not to use the service for any unlawful or prohibited purpose. You are solely responsible for all your activity in connection with the service.",
    "7. Third-Party Services Integration: You acknowledge that our service may integrate with third-party services, which are not under our control. We are not responsible for the content, privacy policies, or practices of any third-party services.",
    "8. Limitation of Liability: To the fullest extent permitted by law, the company shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the service.",
    "9. Termination Clause: We may terminate or suspend your access to our service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.",
    "10. Governing Law & Jurisdiction: This Agreement shall be governed in accordance with the laws of the jurisdiction in which the company is established, without regard to its conflict of law provisions.",
    "11. Severability Clause: If any provision of these Terms is held to be unenforceable or invalid, such provision will be changed and interpreted to accomplish the objectives of such provision to the greatest extent possible under applicable law.",
    "12. Final Agreement Confirmation: By checking this box one last time, you confirm that you have read, understood, and consented to all preceding clauses and appendices, and you acknowledge this final step is required to complete your registration."
];

function loadTerm() {
    termsBox.value = terms[currentTermIndex];
    agreeCheckbox.checked = false;
    continueBtn.disabled = true;
}

agreeCheckbox.addEventListener('change', () => {
    if (!startTime) {
        startTime = new Date();
    }
    continueBtn.disabled = !agreeCheckbox.checked;
});

continueBtn.addEventListener('click', () => {
    currentTermIndex++;
    if (currentTermIndex < terms.length) {
        loadTerm();
    } else {
        const endTime = new Date();
        const timeDiff = Math.round((endTime - startTime) / 1000);
        timeWastedSpan.textContent = timeDiff;
        successModal.classList.remove('hidden');
    }
});

function closeSuccessModal() {
    successModal.classList.add('hidden');
}

successModal.addEventListener('click', closeSuccessModal);
closeSuccessModalBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closeSuccessModal();
});

// Initial load
loadTerm();
