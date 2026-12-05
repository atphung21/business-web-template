import { business } from "./siteContent";

/**
 * TEMPLATE — not legal advice.
 * Andy should review these pages before relying on them. They describe the
 * contact form (Formspree), Calendly bookings, and a small California
 * consulting practice. Edit anything that does not match how the business
 * actually works, and have counsel look at the result before treating it
 * as final.
 */

export const LEGAL_UPDATED = "2026-12-05";

const LEGAL_NAME = "ATP Consulting Services, LLC.";

function updatedLabel(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  return `${months[month - 1]} ${day}, ${year}`;
}

export const legalPages = {
  privacy: {
    kicker: "Privacy",
    heading: "Privacy Policy",
    title: "Privacy Policy | ATP Consulting Services",
    description: `How ATP Consulting Services collects and uses information from the contact form, Calendly bookings, phone calls, and email. Orange County, CA. Call ${business.phone}.`,
    lead: `${LEGAL_NAME} is a small consulting business in Orange County, California. This page explains what we collect when you contact us, book a time, or browse the site, and how to ask us about that information.`,
    updated: LEGAL_UPDATED,
    updatedLabel: updatedLabel(LEGAL_UPDATED),
    notice:
      "This policy is written in plain language for customers. It is not legal advice.",
    sections: [
      {
        heading: "Who we are",
        paragraphs: [
          `${LEGAL_NAME} ("ATP Consulting Services," "we," "us") builds websites, SEO, and digital marketing for small businesses. We are based in Irvine, in Orange County, California, and we also work remotely with clients elsewhere in the United States.`,
          [
            "Phone: ",
            { text: business.phone, href: `tel:${business.phone.replace(/\D/g, "")}` },
            ". Email: ",
            { text: business.email, href: `mailto:${business.email}` },
            ".",
          ],
        ],
      },
      {
        heading: "Information you give us",
        paragraphs: [
          "We collect what you choose to send so we can reply and, if you want one, schedule a conversation.",
          "The contact form on this site asks for your name, email address, phone number, the kind of help you want, and a message. Submitting the form sends that information to us through Formspree, the form service we use. We use it to answer you. A form submission does not by itself make you a client.",
          "Booking a consultation opens Calendly. Calendly collects the details you enter there, such as your name, email address, and the time you pick, and shares them with us so we can hold the appointment. Calendly's own terms and privacy policy apply to information you type into their pages.",
          "If you call, email, or message us on LinkedIn, we keep what you send and what we need to respond, including your phone number or email address.",
        ],
      },
      {
        heading: "Information collected while you browse",
        paragraphs: [
          "This site is hosted on Cloudflare. Cloudflare may process technical information such as your IP address, browser type, and the pages you request in order to deliver the site and protect it from abuse. We do not run our own advertising cookies or a marketing analytics tracker on this site.",
          "The contact form and the Calendly scheduler are provided by those companies. When their form or widget loads, they may set cookies or collect technical data under their own policies. We use that information only to receive your message or your booking.",
        ],
      },
      {
        heading: "How we use information",
        paragraphs: [
          "We use contact and booking details to reply, prepare for a consultation, propose work, deliver services you hire us for, and keep ordinary business records. We do not use your form submission to send unrelated marketing blasts. We do not sell your personal information, and we do not share it for cross-context behavioral advertising.",
        ],
      },
      {
        heading: "Companies that process information for us",
        paragraphs: [
          [
            "Formspree receives contact-form submissions so they can reach us. Their privacy policy is at ",
            { text: "formspree.io/legal/privacy-policy", href: "https://formspree.io/legal/privacy-policy" },
            ".",
          ],
          [
            "Calendly handles consultation scheduling. Their privacy notice is at ",
            { text: "calendly.com/privacy", href: "https://calendly.com/privacy" },
            ".",
          ],
          [
            "Cloudflare hosts this website and protects it. Their privacy policy is at ",
            { text: "cloudflare.com/privacypolicy", href: "https://www.cloudflare.com/privacypolicy/" },
            ".",
          ],
          "We may also use ordinary business email and phone tools to read and answer what you send. We do not authorize those providers to use your information for their own marketing.",
        ],
      },
      {
        heading: "California privacy rights",
        paragraphs: [
          "If you are a California resident, you can ask us for the categories and specific pieces of personal information we have collected about you, ask us to correct inaccurate information, and ask us to delete information, subject to exceptions that let us keep records we need for a transaction, security, or the law.",
          "We do not sell personal information, and we do not share it for cross-context behavioral advertising, as those ideas are used in the California Consumer Privacy Act. We will not discriminate against you for making a request.",
          [
            "To make a request, email ",
            { text: business.email, href: `mailto:${business.email}` },
            ` or call ${business.phone}. We may need to confirm that the request is yours before we act on it. You can also use an authorized agent if you provide written permission.`,
          ],
        ],
      },
      {
        heading: "How long we keep information",
        paragraphs: [
          "We keep inquiry and booking details for as long as we need them to respond, do the work you asked about, and keep normal business and tax records. When we no longer need them, we delete them or remove the details that identify you.",
        ],
      },
      {
        heading: "Children",
        paragraphs: [
          "This site is for business owners and is not directed at children under 16. We do not knowingly collect personal information from children. If you believe a child sent us information, email us and we will delete it.",
        ],
      },
      {
        heading: "Changes",
        paragraphs: [
          "If we change this policy, we will post the new version on this page and change the date above. The new version applies from the date it is posted.",
        ],
      },
      {
        heading: "Contact us about privacy",
        paragraphs: [
          [
            "Email ",
            { text: business.email, href: `mailto:${business.email}` },
            ` or call ${business.phone}. You can also read the `,
            { text: "Terms of Service", href: "/terms" },
            ".",
          ],
        ],
      },
    ],
  },
  terms: {
    kicker: "Terms",
    heading: "Terms of Service",
    title: "Terms of Service | ATP Consulting Services",
    description: `Terms for using the ATP Consulting Services website, contact form, and Calendly booking. Orange County, California. Call ${business.phone}.`,
    lead: `These terms cover use of the ${LEGAL_NAME} website, the contact form, and consultation booking. A paid project is covered by the separate agreement we both sign or confirm in writing.`,
    updated: LEGAL_UPDATED,
    updatedLabel: updatedLabel(LEGAL_UPDATED),
    notice:
      "These terms are written in plain language for customers. They are not legal advice.",
    sections: [
      {
        heading: "Using this site",
        paragraphs: [
          `This website is operated by ${LEGAL_NAME}, based in Irvine, Orange County, California. By using the site, sending the contact form, or booking a time, you agree to these terms. If you do not agree, please do not use the site.`,
          "The site describes website, SEO, and digital marketing services for small businesses. Pages, articles, and examples are general information about how we work. They are not a promise that a particular ranking, traffic number, or sales result will happen for your business.",
        ],
      },
      {
        heading: "Contacting us is not yet a client relationship",
        paragraphs: [
          "Sending the contact form, booking a Calendly time, calling, or emailing does not make you a client and does not require either of us to start a project. We become obligated to do paid work only when we both agree on the scope and terms in writing, which may be an email that states the work, the price, and the timing.",
          "A free consultation is a conversation. You get recommendations you can use or ignore. There is no fee for that first conversation unless we tell you otherwise before you book.",
        ],
      },
      {
        heading: "The contact form and Calendly",
        paragraphs: [
          "The contact form is delivered by Formspree. Please send accurate contact details so we can reply. Do not send passwords, payment card numbers, or other people's private information through the form.",
          "The booking button opens Calendly. The time you pick is a request for a conversation. If we cannot make that time, we will offer another. Calendly's own terms apply to your use of their scheduler.",
          [
            "How we handle what you submit is described in the ",
            { text: "Privacy Policy", href: "/privacy" },
            ".",
          ],
        ],
      },
      {
        heading: "Services and results",
        paragraphs: [
          "Search rankings, ad performance, and lead volume depend on your market, your competitors, your offer, and third parties such as Google. We do not guarantee a specific ranking, number of calls, or amount of revenue. We do agree to do the work described in a written scope with reasonable care.",
          "You are responsible for the accuracy of information you ask us to publish, including your business name, phone number, services, and claims about licenses or results. You keep ownership of your name, logo, and other materials you provide. You give us permission to use them for the project you hired us to do.",
        ],
      },
      {
        heading: "Our content",
        paragraphs: [
          "The text, layout, graphics, and code on this site belong to ATP Consulting Services unless we say otherwise. You may read it and share a link to it. You may not copy the site design or articles for your own commercial site, or present our client examples as your own work.",
          "Client names and quotes on the site are used with permission to describe work we have done. They are not an offer of the same result for every business.",
        ],
      },
      {
        heading: "Acceptable use",
        paragraphs: [
          "Do not misuse the site, the form, or the scheduler. That includes sending spam, probing or disrupting the site, attempting to access another person's information, or using the site in violation of the law. We may ignore submissions that look abusive or irrelevant.",
        ],
      },
      {
        heading: "Third-party services",
        paragraphs: [
          "Links to client sites, LinkedIn, Formspree, Calendly, and other services leave our site or load their tools. Those companies are responsible for their own sites, outages, and policies. We are not responsible for a third-party service being unavailable.",
        ],
      },
      {
        heading: "Disclaimers and liability",
        paragraphs: [
          "The site is provided as-is. To the extent the law allows, we disclaim implied warranties of merchantability, fitness for a particular purpose, and non-infringement. We do not warrant that the site will be uninterrupted or error-free.",
          "To the extent the law allows, ATP Consulting Services is not liable for indirect, incidental, or consequential damages, or for lost profits, arising out of your use of the website, the contact form, or a free consultation. Our total liability for a claim about the website itself is limited to one hundred dollars. Liability for a paid project is governed by that project's agreement, not by this sentence.",
          "Some states do not allow certain disclaimers or limits. In those cases, the limits apply only as far as the law allows. Nothing here limits liability for fraud or for injury where the law does not allow a limit.",
        ],
      },
      {
        heading: "California law",
        paragraphs: [
          "These terms are governed by the laws of the State of California, without regard to conflict-of-law rules. Courts located in Orange County, California, are the agreed venue for a dispute about these website terms, except where the law requires otherwise.",
        ],
      },
      {
        heading: "Changes",
        paragraphs: [
          "We may update these terms by posting a new version on this page and changing the date above. Continued use of the site after that date means you accept the update. A project agreement already in place is changed only if that agreement says so.",
        ],
      },
      {
        heading: "Questions",
        paragraphs: [
          [
            "Email ",
            { text: business.email, href: `mailto:${business.email}` },
            ` or call ${business.phone}.`,
          ],
        ],
      },
    ],
  },
};
