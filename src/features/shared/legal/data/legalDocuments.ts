export type LegalSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type LegalDocument = {
  title: string;
  summary: string;
  updated: string;
  sections: LegalSection[];
};

export const LEGAL_LAST_UPDATED = "28 December 2026";

export const legalEntity = {
  name: "Qynara Technologies Limited",
  registration: "RC 9436348",
  address: "18, Road 23, Airforce, Akobo, Ibadan, Oyo State, Nigeria",
  privacyEmail: "privacy@ontiver.com",
  supportEmail: "support@ontiver.com",
};

const ENTITY = `${legalEntity.name} (${legalEntity.registration})`;

export const legalDocuments: Record<string, LegalDocument> = {
  "/privacy": {
    title: "Privacy Policy",
    summary:
      "How Ontiver collects, uses, shares and protects personal data, how long we keep it, and the rights you have under the Nigeria Data Protection Act 2023.",
    updated: LEGAL_LAST_UPDATED,
    sections: [
      {
        heading: "Who we are",
        paragraphs: [
          `Ontiver is operated by ${ENTITY}, a company incorporated in Nigeria with its registered office at ${legalEntity.address} ("Ontiver", "we", "us").`,
          "We are registered with the Nigeria Data Protection Commission as a data controller and processor of major importance (Registration ID NDPC/DCP/14404).",
          "We are the data controller for personal data we collect to run ontiver.com, the Ontiver app and vault, and the accounts of businesses and developers that use our dashboards and API.",
          "When a business (our customer) uses Ontiver to verify its own customers, that business decides why and how the verification happens. For that data we act as its data processor and follow its instructions; the business's own privacy notice also applies, and we help it respond to your requests.",
          `Our Data Protection Officer oversees how we handle personal data and is your point of contact for any privacy question or request: email ${legalEntity.privacyEmail} or write to us at the address above.`,
        ],
      },
      {
        heading: "Information we process",
        paragraphs: ["Depending on how you use Ontiver, we process:"],
        bullets: [
          "Account details: name, email address, phone number, password (stored only as a one-way hash), multi-factor authentication settings, and your role in an organisation.",
          "Identity verification data: government identification numbers such as NIN and BVN, identity document images and the details read from them, a selfie or short liveness video, and face-comparison data derived from them.",
          "Contact proofs: confirmation that you control a phone number or email address. One-time codes are never stored in readable form.",
          "Address data: the address you declare, its postcode, the matching result from the NIPOST postcode register, and, when you verify your address in the app, the precise location of your phone at the moment you confirm the address and at each check-in from home, with its accuracy and whether the device reported a simulated location. Each check-in keeps only how far you were from that spot, never the coordinates. Your address code is worked out from the location when it is shown and is not stored separately. We never track your location in the background.",
          "Share links: when you share a proof by link or QR code, the details you chose, when the link expires, and how often it was opened. We store only a fingerprint of the link itself.",
          "Screening results: whether a name matches sanctions, politically exposed person or adverse media lists, where a business requests screening.",
          "Bank account data: only where you connect a bank account and agree to share it, for example to confirm account ownership.",
          "Proofs and sharing records: proofs issued to your vault, and a record of each request to share them, including who asked, the purpose, the fields requested and your decision.",
          "Payment details for paid plans: billing contact, plan and invoice history, and the card brand and last four digits returned by our payment processor. We never receive or store full card numbers.",
          "Support and communications: messages you send us, support tickets, waitlist and newsletter sign-ups.",
          "Technical data: IP address, device and browser type, request logs, security events, and error reports.",
          "Face checks for work: when an organisation you work with asks you to confirm it's you, for example before a shift or a delivery, the selfie and short liveness capture you take, and the result of the check (whether it matched), when it happened, the occasion and the organisation's own reference for the shift or job. Ontiver does not keep the selfie or the liveness capture.",
          "Sign-in approvals: when you sign in to a website by scanning its code with the Ontiver app or approving on your phone, the website's name and address, the browser's type, and the browser's approximate location (city and country, worked out from its IP address), so your phone can show you who is asking before you approve. We never use your phone's location for this.",
          "Sign-in with Google or Apple: the account identifier, name and email those providers share with your permission.",
          "Progress in the app: your setup steps, badges, privacy check-ups, and your answers to the scam-awareness lessons, including which red flags you found. These are private to you.",
          "Invites: the invite programme runs for limited periods that we announce in the app, and invites only count while one is running. If you join with someone's invite code, the fact that they invited you and whether your NIN or BVN check is done. If you switch on your own invite code, the people who joined with it, your points and rank, any trophies, and how you chose to appear on the leaderboard (first name and initial, a nickname, or hidden, with or without your profile photo). So that one person can only count once in a programme, we keep a keyed fingerprint of the NIN or BVN of people who verify while it runs, never the number itself.",
          "Username: if you choose one, the username, when you chose it, and whether people can find you by it. There is no search or list of usernames: someone has to type yours exactly.",
          "Family by username: if you ask to add someone to your family, or they ask to add you, who asked, the relationship chosen, and whether and when it was approved.",
          "Family profiles: if you add a child or another person you care for, their name, date of birth and relationship to you, as you type them. We keep these encrypted. We also record when you show a guardian card and how many times it was checked, not who checked it.",
          "Document reminders: the type, expiry date and last four characters of documents you add to your vault, so we can remind you to renew them. We don't keep the full number or a picture.",
          "Photos on your ID card, work pass and family profiles: these stay encrypted on your phone. When you show a card or pass, your phone locks the photo and we pass the locked copy to the person who scans your code. The key is inside the code, so we can't open the photo.",
          "Scanning a document to fill in its details: your phone reads the picture itself. The picture is not sent to us, and the app deletes it straight after.",
        ],
      },
      {
        heading: "Where the information comes from",
        paragraphs: [
          "Most information comes from you directly. We also receive information from a business that asks you to verify with Ontiver, from identity and screening providers and authorised government and bank identity records when we run a check you or that business requested, from Google or Apple if you use them to sign in, and automatically from your device when you use our services.",
        ],
      },
      {
        heading: "Google user data",
        paragraphs: [
          "If you choose Sign in with Google in the Ontiver app or on ontiver.com, we ask Google only for the basic sign-in scopes: openid, email and profile. Google then shares your Google account ID, your name, your email address, whether that email address is verified, and your profile picture link. We do not request access to your Gmail, contacts, calendar, Drive or any other Google data.",
          "We use this information only to create your Ontiver account, sign you in, show your name in the app, and contact you about your account. We do not use it for advertising, we do not sell it, we do not use it to build profiles or to train AI or machine-learning models, and we do not let people read it except where you ask us for support, for security investigations, or where the law requires.",
          "We store your Google account ID and email address with your Ontiver account, encrypted at rest. Google also gives us a sign-in token. We keep it encrypted and use it only to revoke Ontiver's access when you unlink Google or delete your account. We never receive your Google password.",
          "We share Google user data only with the service providers that host and secure Ontiver (listed below), and only to run your account, or where the law requires it. We do not transfer it to anyone else.",
          "We keep this information while your Google sign-in is linked. You can unlink Google in the app under Settings, Account & sign-in, Linked sign-in methods, or delete your Ontiver account; we then delete the Google account ID and revoke the token, subject to the records the law requires us to keep. You can also remove Ontiver's access at any time at myaccount.google.com/permissions.",
          "Ontiver's use and transfer of information received from Google APIs to any other app will adhere to the Google API Services User Data Policy (developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.",
        ],
      },
      {
        heading: "Signing in to other websites and apps with Ontiver",
        paragraphs: [
          "Some websites and apps let you sign in with Ontiver. Before anything is shared, we show you who is asking, what they want and why, and you choose. Each website receives only what you approve, from this list: your name and profile photo, your email address and whether it is verified, whether your phone number is verified, and whether your identity is verified. We confirm that a detail was verified; we never give a website your phone number, identity numbers, documents or face images through sign-in.",
          "A website can say some details are required. If one of them isn't verified on your account yet, we tell you what is missing and the sign-in waits until you verify it, so a website never receives an unverified detail in place of a verified one.",
          "Each website gets a different identifier for you, so websites cannot use Ontiver to link your accounts with each other.",
          `We keep a record of what you approved for each website, when, and the wording you saw, so you and the website can see what was agreed. You can withdraw a website's access at any time by emailing ${legalEntity.privacyEmail}; it then can't sign you in or receive anything new until you approve it again. What it already received stays under that website's own privacy policy.`,
        ],
      },
      {
        heading: "Living in, working at or visiting an estate that uses Ontiver",
        paragraphs: [
          "Some gated estates use Ontiver Estates and the Ontiver Gate app to decide who comes through their gates. The estate's management decides why and how this is done, so it is the data controller for the estate's gate records and we act as its data processor. The estate must have a lawful reason for keeping these records, usually its legitimate interest in keeping residents and property safe. We are the data controller for your own Ontiver account and identity check, as described in the rest of this policy.",
          `To see, correct, delete or object to a gate record or a registration, contact the estate's management or email ${legalEntity.privacyEmail}. You don't need an Ontiver account to do this.`,
        ],
        bullets: [
          "Residents: the estate sees your name, part of your email address, your home, whether you are approved, and when you joined. It never sees your NIN, BVN, identity document or selfie.",
          "Household staff, drivers, tenants and others a resident registers: the resident gives us your name, phone number and role, and you get a link, from the resident or by text, so you can accept or decline. The estate and the resident see your name, phone number, role and home, and whether the estate's check of you is complete.",
          "Guards: the estate gives us your name, a PIN, which we store only in scrambled form, and your phone number if it adds one. If you are asked to verify your identity, the estate sees the result, never your NIN, BVN, identity document or selfie. We also record when you come on and go off duty, and at which gate.",
          "Visitors: a resident can give us your name when they make you a visitor code. If you arrive without a code or pass, the guard can write in your name. You don't need an Ontiver account.",
          "At the gate: the guard's phone records who came in or went out, the gate, the time, the guard on duty, and whether entry was allowed. The camera is used only to read the code on a pass, and the app doesn't keep pictures.",
          "On guards' phones: each phone keeps an encrypted list of the names, roles and homes allowed through that gate, so it works without a signal. The estate can remove a phone at any time, and the app wipes the list if it hasn't been updated for 7 days.",
          "Who else sees gate records: residents see arrivals and departures of their own visitors and the people they registered, for the last 14 days, and get a notification when one of them arrives. Authorised Ontiver staff can see an estate's records to support it and keep it safe, and changes they make are logged. We never sell gate records or use them for advertising.",
        ],
      },
      {
        heading: "Why we use information and our legal bases",
        paragraphs: [
          "We process personal data only where the Nigeria Data Protection Act 2023 allows it:",
        ],
        bullets: [
          "To provide the service you or a business asked for, such as creating your account, running verification checks, issuing proofs and sharing them when you approve, running the invite programme and leaderboard if you take part, and connecting you with family and organisations by username when you ask for it (performance of a contract).",
          "To verify identity using biometric data, to share your proofs with others, and to send marketing emails and newsletters (your consent, which you can withdraw at any time: every marketing email and newsletter has a one-click unsubscribe link, and you can switch marketing off in the app's notification settings).",
          "To keep records required by anti-money laundering, counter-terrorist financing and tax law, and to respond to lawful requests from authorities (legal obligation).",
          "To secure our services, prevent fraud and misuse, fix errors and improve Ontiver, in ways you would reasonably expect and that do not override your rights (legitimate interests). This includes keeping the invite fingerprint described below after an account is deleted during an invite programme, so the same person can't be counted twice; you can object by emailing us.",
        ],
      },
      {
        heading: "Biometric and other sensitive data",
        paragraphs: [
          "Face images, liveness video and face-comparison data are sensitive personal data. We process them only with your explicit consent and only to confirm that you are the person on the identity record or document or, if you agree to re-verification or to a face check an organisation you work with asks for, that you are still that person.",
          "Selfie checks in the Ontiver app: when you verify your NIN, BVN or another ID, our verification partner, Smile ID, takes a selfie and a few liveness photos and compares them with the photo on the official record or on your document. The photos go from your phone to Smile ID. Ontiver keeps the result of the check, not the photos.",
          "Face tracking on iPhones and iPads with a TrueDepth camera: during the selfie step, Smile ID's software may use Apple's face tracking to read the position of your face and your expression, such as a smile, to confirm that a live person is taking the selfie. This is processed on your device, in memory, only while the selfie screen is open. No face map, depth data or expression data is stored, sent to Ontiver or Smile ID, or shared with anyone else, and it is never used for advertising or tracking. It is separate from Face ID, which Apple handles and we never see.",
          "How long Smile ID keeps your photos: Smile ID keeps selfie and liveness photos for no longer than 5 years from the check, or longer only where the law, an investigation or a legal claim requires it, as set out in its data retention policy at smile.id/data-retention-policy. Deleting your Ontiver account does not by itself delete the photos Smile ID holds. To have them deleted, email us at the privacy address above and we will pass your request to Smile ID, or write to Smile ID at dpo@usesmileid.com.",
          "On Ontiver's own servers, liveness media is deleted within 6 hours and identity document images within 24 hours of the check. Unless you agree to re-verification, we keep the result of the check, not the biometric data itself.",
          "If you agree to re-verification, we keep your 3D face template and its audit images on our private face-check server, so organisations you connect to can ask you to confirm it's still you. We keep them until you withdraw consent or delete your account. Organisations never receive them; they receive only the result. If you don't agree, face-comparison templates are deleted within 24 hours of the check.",
          "If you agree to re-verification, we also keep protected hashes of the details you verified, so an ID scan can be compared with them. The photo of your ID and the details read from it are deleted after the comparison.",
          "Face checks for work: an organisation you work with, such as a delivery or ride platform, can ask you to confirm it's still you, for example at the start of a shift, so nobody else can work under your account. You take a selfie with a short liveness capture, either on a page Ontiver hosts (where you agree to each check) or in the organisation's own app (where the organisation must tell you and get your agreement first). The selfie is compared with the reference selfie kept by our verification partner, Smile ID, from your own identity verification. Ontiver does not keep the selfie or the liveness capture; the organisation receives only the result. You are told in the Ontiver app after every check, so you can report one you didn't take. If several checks in a row don't match, the organisation can pause your work pass until it confirms who you are in person. The organisation must offer you another way to prove who you are, and remains responsible for any decision it makes based on a check.",
        ],
      },
      {
        heading: "Automated checks and decisions",
        paragraphs: [
          "Verification checks are automated: they compare the information you provide with authoritative records and return a result with reasons. Where a business makes a decision about you based on those results, that business is responsible for the decision and must offer you a way to have it reviewed by a person.",
          "Some Ontiver features use AI to draft or explain information for people at businesses, for example drafting a verification workflow. AI never makes a verification decision. Before any text reaches an AI provider, personal identifiers are replaced with tokens.",
        ],
      },
      {
        heading: "Who we share information with",
        paragraphs: [
          "We do not sell personal data. We share it only as needed to provide Ontiver, with:",
        ],
        bullets: [
          "Businesses you choose to share a proof with, and only the fields you approve, for the purpose and period shown when you approve.",
          "Other Ontiver users, for invites: if you switch on your invite code and choose to appear, the leaderboard shows your chosen name, or your username if you prefer, your profile photo if you allow it, your points and rank. The person who invited you sees your first name and initial and whether you have finished verifying, never your identity numbers or documents. Nobody sees who you invited.",
          "Other Ontiver users, by username: someone who types your exact username sees your first name and initial, unless you switch this off. If they ask to add you to their family, you see their name, username, photo and whether we have verified them, and you decide. If you approve, each of you sees the same details about the other, and nothing else.",
          "Organisations that ask for your details by username: they learn nothing about you from the username. They receive only what you approve.",
          "People you show an ID card, work pass or guardian card: they see what is on it, including your photo if you added one. A guardian card shows your verified name and the first name, age and relationship of the person you care for.",
          "The business that asked you to verify, which receives the results of the checks it requested.",
          "An organisation you work with that asks for a face check, which receives only the result (matched or not), never your selfie.",
          "A customer of an organisation you work with, while you do a job for them: if the organisation creates a trust card for a delivery, trip or visit, the customer who opens it sees your first name, your role, that you are verified, and whether you passed a face check that day. Never your surname, photo, phone number or identity numbers. The card stops working when it expires or the organisation withdraws it.",
          "Identity and screening providers: Smile ID, which takes and checks your selfie, liveness and ID photos, and authorised sources of government and bank identity records such as NIN and BVN records.",
          "Communication providers: Resend for email, Sendexa for text messages (SMS), and Meta, which runs WhatsApp, for codes sent by WhatsApp. They receive your phone number or email address and the message itself, including the code.",
          "The management of an estate you live in, work at or visit, if it uses Ontiver Estates, and the guards at its gates, who see only what is described in the section on estates above.",
          "NIPOST, for postcode lookups. We send only the postcode or coordinates, never your name.",
          "Paystack for payments, and Mono for bank account data you choose to connect.",
          "Infrastructure providers: Render (application hosting and databases), Cloudflare (encrypted file storage), Google Cloud (encryption key management) and Sentry (error monitoring, configured not to collect personal data).",
          "OpenAI, only for AI features a business has switched on, and only with personal identifiers replaced by tokens.",
          "Google and Apple, if you use them to sign in.",
          "Expo, Apple and Google, to deliver notifications to the Ontiver app. A notification can say which business asked for your details, or who arrived at your estate's gate, but never contains identity numbers or documents.",
          "Professional advisers, auditors, insurers, and regulators or law enforcement where the law requires it, and a buyer or successor if our business is reorganised or sold, under equivalent protections.",
        ],
      },
      {
        heading: "International transfers",
        paragraphs: [
          "Our application servers and databases are hosted by Render in the United States, and some of our providers operate in other countries. When personal data leaves Nigeria, we rely on the transfer grounds in Part VIII of the Nigeria Data Protection Act 2023, including contractual safeguards with each provider, and we encrypt data in transit and at rest.",
        ],
      },
      {
        heading: "How long we keep information",
        paragraphs: [
          "We keep personal data only as long as we need it for the purpose it was collected for, or as the law requires:",
        ],
        bullets: [
          "On Ontiver's servers, liveness media: up to 6 hours. Identity document images and face-comparison templates: up to 24 hours.",
          "Selfie, liveness and ID photos held by Smile ID: no longer than 5 years from the check, or longer only where the law, an investigation or a legal claim requires it.",
          "Face tracking data from the TrueDepth camera: not kept. It is cleared from the device's memory when the selfie screen closes.",
          "If you agree to re-verification, your 3D face template, its audit images and protected hashes of your verified details: until you withdraw consent or delete your account.",
          "Details you type for a request from an organisation: encrypted, and deleted from Ontiver up to 30 days after you share them. The organisation keeps its copy under its own privacy policy.",
          "Details you choose to save for later requests: encrypted, until you remove them in Settings or delete your account.",
          "Raw responses from verification providers: up to 7 days.",
          "Normalised verification evidence: up to 30 days.",
          "Issued proofs: up to 1 year, or until they expire or you revoke them, whichever is sooner.",
          "Address checks: the precise location and the address you declared are erased 30 days after a check ends without a proof, is replaced by a newer one, or its proof is revoked.",
          "Email preferences: if you unsubscribe, we keep only a one-way fingerprint of your email address so we never email you marketing again, not the address itself.",
          "Audit records of verifications, approvals and sharing: 7 years, to meet anti-money laundering and dispute-resolution requirements.",
          "Face check results (whether it matched, when, the occasion and the organisation's reference, never the selfie): 12 months. Face check links and trust cards: 90 days. A pause on your work pass is kept while it is in force, and for 12 months after it is lifted.",
          "Sign-in approval records (the website, the browser's type and its approximate location): 90 days, so we can look into a sign-in you report. The audit record that a sign-in happened is kept with the audit records above.",
          "Estate gate records: visitors' names, 90 days after the visit; gate entries and guards' duty times, 12 months.",
          "Estate registrations (residents, household staff and guards): while the estate uses Ontiver Estates, or until you ask for yours to be deleted. When you delete your Ontiver account, your name and phone number are removed from every home and guard list. Your name stays in past gate entries until those entries are deleted.",
          "Badges, lesson answers, invite records and points: while your account is open. When you delete your account they are deleted; if you invited someone or were invited, the other person keeps their points, and your name is removed from their list.",
          "Usernames: while you use yours. If you change it, remove it or delete your account, nobody else can take the old one for 90 days, so no one can pass themselves off as you. After an account is deleted, nothing in our records links the name to you.",
          "Family requests by username: a request nobody answers closes after 14 days. Declined, closed and ended ones are deleted after a year, except a block, which stays until you lift it. All of them are deleted when either person deletes their account.",
          "Family profiles and document reminders: until you remove them or delete your account.",
          "Locked photos passed to someone who scans your code: until the code stops working. We can't open them.",
          "Invite fingerprints (a keyed fingerprint of a NIN or BVN, never the number): deleted 30 days after each invite programme ends. If you delete your account while a programme is running, we keep your fingerprint until then with nothing that links it to you or your account, so it can only stop the same identity being counted twice in that programme. It is never kept for more than 24 months, and after it is deleted you can rejoin and take part in a later programme.",
          "Account details: while your account is open. After a deletion request is processed, we delete or anonymise them, except records we must keep for the periods above.",
          "Support messages: for as long as needed to resolve your request and keep a record of how it was handled.",
        ],
      },
      {
        heading: "How we protect information",
        paragraphs: [
          "We encrypt data in transit with TLS and at rest. Identity data is encrypted with keys managed in Google Cloud Key Management Service, and raw personal data is minimised once a check is complete. Each organisation's data is isolated at the database level. Staff and business accounts use multi-factor authentication, sensitive actions require recent re-authentication, and access is logged.",
          "No system is perfectly secure. If a breach is likely to put your rights at risk, we will notify the Nigeria Data Protection Commission within 72 hours of becoming aware of it, and tell you without undue delay where it is likely to put you at high risk, with what happened and what you can do.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: ["Under the Nigeria Data Protection Act 2023 you can ask us to:"],
        bullets: [
          "Give you a copy of your personal data, including in a portable format.",
          "Correct personal data that is inaccurate or incomplete.",
          "Delete your personal data, subject to the records we must keep by law.",
          "Restrict or object to processing based on our legitimate interests.",
          "Withdraw your consent at any time, for example by revoking a shared proof. This stops future processing but does not affect processing already done.",
          "Not be subject to a decision based solely on automated processing that significantly affects you, and have a person review it.",
        ],
      },
      {
        heading: "How to make a request",
        paragraphs: [
          `Email ${legalEntity.privacyEmail}. You can also download or delete your data in the Ontiver app, or start a deletion request on our Account Deletion page. We may ask you to confirm your identity, and we respond within 30 days.`,
          "If your data was collected by a business that verified you through Ontiver, you can contact that business or us; we will pass your request on and help it respond.",
          "If you are not satisfied with our response, you can complain to the Nigeria Data Protection Commission (ndpc.gov.ng).",
        ],
      },
      {
        heading: "Children",
        paragraphs: [
          "Ontiver accounts are for people aged 18 and over, and we do not knowingly collect personal data directly from children.",
          "A parent or guardian can add a child to their own account, to keep track of the child's documents and to show a guardian card, for example at a school. Only add a child if you are their parent or legal guardian: by adding them, you give consent on their behalf. We use the details only for these features, never for advertising, and you can remove them at any time.",
          "If you believe a child has given us personal data, or that someone added a child they are not responsible for, contact us and we will delete it.",
        ],
      },
      {
        heading: "Changes to this policy",
        paragraphs: [
          "We will update this policy when our practices change and show the date of the latest version at the top of this page. If a change materially affects how we use your personal data, we will tell you by email or in the app before it takes effect.",
        ],
      },
    ],
  },
  "/terms": {
    title: "Terms of Use",
    summary:
      "The agreement between you and Qynara Technologies Limited for using Ontiver's website, app, dashboards and API.",
    updated: LEGAL_LAST_UPDATED,
    sections: [
      {
        heading: "About these terms",
        paragraphs: [
          `These terms are an agreement between you and ${ENTITY}, the company that operates Ontiver, with its registered office at ${legalEntity.address}. By creating an account or using ontiver.com, the Ontiver app, our dashboards or our API, you accept these terms.`,
          'If you use Ontiver on behalf of a business, you confirm that you are authorised to accept these terms for it, and "you" includes that business. A signed order form or enterprise agreement with us takes priority over these terms where they conflict.',
        ],
      },
      {
        heading: "Eligibility",
        paragraphs: [
          "You must be at least 18 years old and able to enter into a binding contract. You must not use Ontiver if the law prohibits you from doing so, or if we have previously closed your account for breaching these terms.",
        ],
      },
      {
        heading: "Your account",
        paragraphs: [
          "Give accurate information and keep it up to date. Keep your password, multi-factor authentication device, API keys and secrets confidential, and tell us immediately at support@ontiver.com if you suspect unauthorised access. You are responsible for activity under your account, including activity by team members you invite and by systems using your API keys.",
        ],
      },
      {
        heading: "What Ontiver provides",
        paragraphs: [
          "Ontiver lets people verify their identity once and reuse proof of it with their permission, and lets businesses run verification checks, manage verification workflows, and receive proofs that people choose to share. Features depend on your plan, as described on our pricing page.",
          "Sandbox accounts and sandbox API keys use test data only and must not be used with real people's information.",
        ],
      },
      {
        heading: "Verification results and proofs",
        paragraphs: [
          "A verification result shows what the selected checks found, at the time they ran, against the sources available to us. Results are not a guarantee of a person's identity, character, creditworthiness or eligibility, and sources can be incomplete or unavailable.",
          "If you are a business, you remain responsible for your own decisions, for complying with the know-your-customer, anti-money laundering and other rules that apply to you, and for giving people a way to challenge decisions that affect them.",
          "If you are an individual, you decide whether to share a proof. Each request shows who is asking, why, which fields and for how long. You can revoke sharing at any time; revocation stops future access but cannot recall information already shared.",
        ],
      },
      {
        heading: "Business and developer responsibilities",
        paragraphs: ["If you use Ontiver as a business or developer, you must:"],
        bullets: [
          "Have a lawful basis, and where required consent, for every person you ask to verify, and tell them how their data will be used.",
          "Request only the checks and fields you need for the stated purpose.",
          "If you use face checks for the people who work with you, tell them before you start what you check, when and why, and what happens if a check fails; get their agreement to each check you capture in your own app; offer another way to prove who they are, such as a check in person; use the results only to confirm who is working, not to monitor them beyond that; and remain responsible for any decision you make based on a check. If you show your customers trust cards, tell the people who work with you what customers will see, create a card only for a job the person is doing for that customer, and withdraw it if the job changes hands.",
          "Keep API secrets on your servers, never in browser or mobile code, and rotate them if they may have been exposed.",
          "Comply with the Nigeria Data Protection Act 2023 and any other data protection law that applies to you, and with the data processing terms that form part of your agreement with us.",
          "Respect the request limits of your plan and our documented rate limits.",
        ],
      },
      {
        heading: "Acceptable use",
        paragraphs: ["You must not:"],
        bullets: [
          "Verify, impersonate or submit information about a person without their knowledge and a lawful basis.",
          "Use Ontiver to commit fraud, launder money, finance terrorism, discriminate unlawfully, or evade sanctions.",
          "Submit false, altered or stolen documents, images or identification numbers.",
          "Probe, scan or test our systems for vulnerabilities without our written permission, or bypass security, rate limits or plan limits.",
          "Copy, resell or build a competing database from verification results, or scrape our services.",
          "Interfere with Ontiver's operation or other users' use of it.",
        ],
      },
      {
        heading: "Fees and payment",
        paragraphs: [
          "Sandbox is free. Paid plans are charged in advance, through our payment processor Paystack, in the currency you choose at checkout (US dollars or Nigerian naira) and at the prices shown on our pricing page or in your order form. Naira prices are set prices, not converted at the exchange rate of the day. Prices exclude applicable taxes, which we add where required.",
          "Usage above your plan's monthly allowance is counted per calendar month (UTC) and charged at the overage rates published for your plan, in your subscription's currency. After each month we email a usage statement. Unless you turn on automatic usage charges, it is an invoice payable from Billing within 14 days. If you turn them on, you authorise us to charge the card on your subscription for each statement, up to the monthly cap you set, no earlier than 5 days after we email the statement; anything above your cap is invoiced instead. You can change the cap or turn automatic charges off at any time in Billing. If you question a statement before it is charged, we hold the charge while we look into it.",
          "Plans renew automatically until cancelled. You can cancel at any time from Billing in your workspace or by emailing support@ontiver.com; cancellation takes effect at the end of the current billing period, and fees already paid are not refunded except where the law requires. We will give at least 30 days' notice of price changes for your plan.",
        ],
      },
      {
        heading: "Availability and support",
        paragraphs: [
          "We work to keep Ontiver available and secure, and we publish target availability for each plan on our pricing page. Targets are not guarantees unless an enterprise agreement includes a service level agreement. We may carry out maintenance and will try to schedule it to minimise disruption.",
          "Ontiver relies on third-party providers, such as identity record sources, mobile networks and payment processors. When a provider is unavailable, related checks may be delayed or return an unavailable result.",
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "Ontiver, its software, documentation and brand belong to us or our licensors. We give you a limited, non-exclusive, non-transferable right to use them while your account is active and in line with these terms. You keep ownership of the data you submit, and you give us the rights we need to process it to provide Ontiver. If you send us feedback, we may use it without obligation to you.",
        ],
      },
      {
        heading: "Privacy",
        paragraphs: [
          "Our Privacy Policy explains how we handle personal data. Where we process personal data on behalf of a business, the data processing terms in that business's agreement with us apply.",
        ],
      },
      {
        heading: "Invite programme",
        paragraphs: [
          "From time to time we run an invite programme in the Ontiver app. Each programme runs for a limited period shown in the app, and we may start, extend, shorten or end it at any time. Points start at zero for each programme.",
          "An invite counts only when the person you invite joins with your code during the programme and passes a NIN or BVN check that has not counted before. Invites made before a programme ends still count if that check finishes within 7 days after the end; nothing else counts after the end.",
          "Points, ranks, badges and trophies are for recognition only. They have no cash value and cannot be exchanged, sold or transferred. Any prize is at our discretion, announced separately, and given outside the app.",
          "Use one account and invite people you know. We may void invites and remove points, and pause or close a code, if we see fake or duplicate accounts, paid or bulk invitations, spam, or any other misuse.",
        ],
      },
      {
        heading: "Suspension and termination",
        paragraphs: [
          "You can close your account at any time from the app or our Account Deletion page. We may suspend or close an account, or disable API keys, if you breach these terms, if we must do so by law, or to protect people, our services or others from harm. Where reasonable, we will tell you first and give you a chance to fix the problem.",
          "When an account closes, your right to use Ontiver ends. We keep and delete data as described in our Privacy Policy. Sections that by their nature should continue, including fees owed, disclaimers, limitation of liability and governing law, survive.",
        ],
      },
      {
        heading: "Disclaimers",
        paragraphs: [
          'Apart from the commitments in these terms, Ontiver is provided "as is" and "as available". To the extent the law allows, we disclaim implied warranties, including fitness for a particular purpose and that the service will be uninterrupted or error-free. Nothing in these terms excludes rights you have as a consumer that cannot be excluded by law.',
        ],
      },
      {
        heading: "Limitation of liability",
        paragraphs: [
          "To the extent the law allows, neither party is liable for indirect or consequential loss, or for loss of profits, revenue, goodwill or data, arising from these terms. Our total liability to you for all claims in any 12-month period is limited to the greater of the fees you paid us in that period and USD 100.",
          "These limits do not apply to liability that cannot be limited by law, including liability for fraud or for death or personal injury caused by negligence.",
        ],
      },
      {
        heading: "Indemnity",
        paragraphs: [
          "If you are a business, you will compensate us for reasonable losses and costs arising from claims by third parties that result from your breach of these terms or of data protection law, or from your decisions based on verification results.",
        ],
      },
      {
        heading: "Changes to these terms",
        paragraphs: [
          "We may update these terms. We will show the date of the latest version at the top of this page and, for material changes, give you at least 30 days' notice by email or in the app. If you keep using Ontiver after a change takes effect, the updated terms apply; if you do not agree, you can close your account before then.",
        ],
      },
      {
        heading: "Governing law and disputes",
        paragraphs: [
          "These terms are governed by the laws of the Federal Republic of Nigeria. We will first try to resolve any dispute informally; contact us at support@ontiver.com. If it is not resolved within 30 days, the courts of Lagos State, Nigeria have exclusive jurisdiction.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          `${ENTITY}, ${legalEntity.address}. Support: ${legalEntity.supportEmail}. Privacy: ${legalEntity.privacyEmail}.`,
        ],
      },
    ],
  },
  "/cookies": {
    title: "Cookie Policy",
    summary:
      "The cookies and browser storage Ontiver uses on ontiver.com, in the Ontiver app and in our dashboards, and how you can control them.",
    updated: LEGAL_LAST_UPDATED,
    sections: [
      {
        heading: "In short",
        paragraphs: [
          "Ontiver does not use advertising or cross-site tracking cookies, and we do not use third-party analytics that profile you. We only use cookies and browser storage that are needed for sign-in, security, and features you choose to use.",
          "Cookies are small files a website stores in your browser. Browser storage (local and session storage) works in a similar way but is never sent to our servers automatically.",
        ],
      },
      {
        heading: "On ontiver.com",
        paragraphs: [
          "Our public website sets no cookies. It uses one browser storage item, and only if you contact support through the website:",
        ],
        bullets: [
          "ontiver.publicSupportSession (local storage): lets you return to your open support conversation. It stays until you close the conversation or clear your browser storage.",
        ],
      },
      {
        heading: "When you sign in",
        paragraphs: [
          "Our app and dashboards (portal, developer, admin and sign-in pages) use the following, all strictly necessary for the service you asked for:",
        ],
        bullets: [
          "ontiver_<area>_refresh_token (cookie): keeps you signed in securely. HttpOnly, Secure and SameSite=Strict, so scripts and other sites cannot read it. Lasts up to 30 days, or until you sign out.",
          "ontiver_<area>_mfa_trust (cookie): remembers a device you chose to trust for two-step sign-in, so you are not asked for a code every time. HttpOnly, Secure and SameSite=Strict. Lasts up to 15 days.",
          "Session storage for your current sign-in, for a verification or sharing request you started before signing in so you can continue it, and for any API key secret you enter in a dashboard. All of it is cleared when you close the tab.",
          "Local storage for interface preferences, such as light or dark theme, a collapsed sidebar and onboarding tips you dismissed.",
        ],
      },
      {
        heading: "Error monitoring",
        paragraphs: [
          "We use Sentry to detect and fix errors. It sets no cookies, is configured not to collect personal data, and records performance for only a small sample of page loads.",
        ],
      },
      {
        heading: "Your choices",
        paragraphs: [
          "Because we only use strictly necessary cookies and storage, we do not show a consent banner. You can clear or block cookies and browser storage in your browser settings at any time. If you block the sign-in cookies, you will need to sign in again more often and some features of the app and dashboards will not work.",
          "If we ever add optional cookies, such as analytics, we will update this policy and ask for your consent first.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          `Questions about this policy: ${legalEntity.privacyEmail}, or ${ENTITY}, ${legalEntity.address}.`,
        ],
      },
    ],
  },
};

export const legalLinks = [
  ["Privacy Policy", "/privacy"],
  ["Terms of Use", "/terms"],
  ["Cookie Policy", "/cookies"],
  ["Account Deletion", "/account-deletion"],
  ["Legal Centre", "/legal"],
];
