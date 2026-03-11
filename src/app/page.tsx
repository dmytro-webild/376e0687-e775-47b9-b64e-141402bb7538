"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import { AlertTriangle, Award, BookOpen, Brain, CheckCircle, Heart, HelpCircle, Lock, PhoneOff, RefreshCw, Shield, Sparkles, TrendingUp, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-shift"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
      contentWidth="smallMedium"
      sizing="largeSmallSizeMediumTitles"
      background="circleGradient"
      cardStyle="outline"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="glass"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          navItems={[
            { name: "Home", id: "home" },
            { name: "Lessons", id: "lessons" },
            { name: "Quiz", id: "quiz" },
            { name: "Tools", id: "tools" },
            { name: "Help", id: "help" }
          ]}
          button={{ text: "Get Started", href: "hero" }}
          brandName="CyberSafe Seniors"
          className="text-lg md:text-xl font-semibold"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardRotatedCarousel
          title="Stay Safe, Secure, and Private Online"
          description="Simple, straightforward guidance for adults 65+ to protect yourself from scams, fraud, and online threats. Learn at your own pace with clear, jargon-free lessons."
          background={{ variant: "plain" }}
          tag="Welcome to CyberSafe Seniors"
          tagIcon={Shield}
          tagAnimation="slide-up"
          buttons={[
            { text: "Begin Free Lesson", href: "lessons" },
            { text: "Learn More", href: "about" }
          ]}
          buttonAnimation="slide-up"
          carouselItems={[
            { id: "1", imageSrc: "http://img.b2bpic.net/free-photo/portrait-woman-with-laptop-working_23-2148937746.jpg", imageAlt: "senior adult using tablet safely online" },
            { id: "2", imageSrc: "http://img.b2bpic.net/free-vector/steal-data-concept-illustrated_23-2148542545.jpg?_wi=1", imageAlt: "email phishing scam warning message" },
            { id: "3", imageSrc: "http://img.b2bpic.net/free-photo/closeup-businessman-using-mobile-phone-video-call-from-office_637285-10972.jpg?_wi=1", imageAlt: "phone scam fraud call warning" },
            { id: "4", imageSrc: "http://img.b2bpic.net/free-photo/senior-man-looking-through-his-laptop-his-wife_23-2148404356.jpg?_wi=1", imageAlt: "online banking security elderly" },
            { id: "5", imageSrc: "http://img.b2bpic.net/free-photo/extreme-close-up-shot-man-working-notebook-data-center_482257-89921.jpg?_wi=1", imageAlt: "strong password creation security" },
            { id: "6", imageSrc: "http://img.b2bpic.net/free-vector/isometric-hacker-activity-template-with-computer-servers-atm-hacking-cyber-thief-online-money-steal-biometric-authorization-security_1284-35296.jpg?_wi=1", imageAlt: "device security software elderly" }
          ]}
          autoPlay={true}
          autoPlayInterval={5000}
          ariaLabel="CyberSafe Seniors hero section with carousel"
          className="min-h-screen text-center"
          titleClassName="text-5xl md:text-6xl font-bold leading-tight text-foreground"
          descriptionClassName="text-2xl md:text-3xl text-foreground/80 mt-6"
          tagClassName="text-xl font-semibold"
          buttonClassName="h-20 md:h-24 px-8 md:px-12 text-xl md:text-2xl font-semibold rounded-soft"
          buttonTextClassName="text-lg md:text-2xl"
        />
      </div>

      <div id="lessons" data-section="lessons">
        <ProductCardOne
          title="Safety Lessons & Categories"
          description="Choose a topic to learn how to protect yourself online. Each lesson includes real-world examples and practical tips you can use today."
          tag="Eight Essential Lessons"
          tagIcon={BookOpen}
          tagAnimation="slide-up"
          products={[
            { id: "1", name: "Email Scams", price: "Learn", imageSrc: "http://img.b2bpic.net/free-vector/steal-data-concept-illustrated_23-2148542545.jpg?_wi=2", imageAlt: "Email scams warning" },
            { id: "2", name: "Phone Scams", price: "Learn", imageSrc: "http://img.b2bpic.net/free-photo/closeup-businessman-using-mobile-phone-video-call-from-office_637285-10972.jpg?_wi=2", imageAlt: "Phone scams alert" },
            { id: "3", name: "Social Media Safety", price: "Learn", imageSrc: "http://img.b2bpic.net/free-photo/modern-senior-woman-with-laptop-coffee_23-2148001785.jpg", imageAlt: "Social media security" },
            { id: "4", name: "Banking & Financial Fraud", price: "Learn", imageSrc: "http://img.b2bpic.net/free-photo/senior-man-looking-through-his-laptop-his-wife_23-2148404356.jpg?_wi=2", imageAlt: "Banking security" },
            { id: "5", name: "Password & Account Security", price: "Learn", imageSrc: "http://img.b2bpic.net/free-photo/extreme-close-up-shot-man-working-notebook-data-center_482257-89921.jpg?_wi=2", imageAlt: "Password strength" },
            { id: "6", name: "Privacy Protection", price: "Learn", imageSrc: "http://img.b2bpic.net/free-photo/african-american-man-using-ai-develop-software-system-with-chroma-key-pc_482257-118525.jpg?_wi=1", imageAlt: "Privacy settings" },
            { id: "7", name: "Safe Browsing & Downloads", price: "Learn", imageSrc: "http://img.b2bpic.net/free-vector/flat-background-safer-internet-day_23-2151121216.jpg?_wi=1", imageAlt: "Safe website browsing" },
            { id: "8", name: "Device Security", price: "Learn", imageSrc: "http://img.b2bpic.net/free-vector/isometric-hacker-activity-template-with-computer-servers-atm-hacking-cyber-thief-online-money-steal-biometric-authorization-security_1284-35296.jpg?_wi=2", imageAlt: "Device protection" }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          ariaLabel="Eight safety lesson categories"
          className="py-16 md:py-24"
          cardClassName="h-72 md:h-80 cursor-pointer hover:shadow-lg transition-shadow"
          imageClassName="w-full h-full object-cover"
          textBoxTitleClassName="text-2xl md:text-3xl font-semibold text-foreground mt-4"
          textBoxDescriptionClassName="text-xl md:text-2xl text-accent mt-2"
        />
      </div>

      <div id="enterprise-tools" data-section="enterprise-tools">
        <FeatureCardNine
          features={[
            {
              id: 1,
              title: "Firewalls: Your Digital Fortress",              description: "A firewall acts like a security guard for your computer. It blocks unwanted visitors from accessing your personal information while you browse safely. Think of it as a protective barrier between you and the internet.",              phoneOne: { imageSrc: "http://img.b2bpic.net/free-vector/isometric-hacker-activity-template-with-computer-servers-atm-hacking-cyber-thief-online-money-steal-biometric-authorization-security_1284-35296.jpg?_wi=3", imageAlt: "Device security" },
              phoneTwo: { imageSrc: "http://img.b2bpic.net/free-vector/computer-background-with-safety-items_1284-1089.jpg?_wi=1", imageAlt: "Network security" }
            },
            {
              id: 2,
              title: "VPNs: Private Tunnels for Your Data",              description: "A VPN creates a secure, private tunnel for your internet activity. Your data travels safely through this tunnel, hidden from outsiders. Companies like Cisco use this technology to keep business information safe—now you can use it too.",              phoneOne: { imageSrc: "http://img.b2bpic.net/free-photo/african-american-man-using-ai-develop-software-system-with-chroma-key-pc_482257-118525.jpg?_wi=2", imageAlt: "Privacy protection" },
              phoneTwo: { imageSrc: "http://img.b2bpic.net/free-vector/flat-background-safer-internet-day_23-2151121216.jpg?_wi=2", imageAlt: "Safe browsing" }
            },
            {
              id: 3,
              title: "Network Security: Enterprise-Grade Protection",              description: "Enterprise security tools protect networks the way a bank protects its vault. These tools monitor for threats, stop attackers, and keep your personal devices safe. Cisco's technology helps millions stay secure—and it's now accessible to you.",              phoneOne: { imageSrc: "http://img.b2bpic.net/free-vector/computer-background-with-safety-items_1284-1089.jpg?_wi=2", imageAlt: "Network security" },
              phoneTwo: { imageSrc: "http://img.b2bpic.net/free-vector/isometric-hacker-activity-template-with-computer-servers-atm-hacking-cyber-thief-online-money-steal-biometric-authorization-security_1284-35296.jpg?_wi=4", imageAlt: "Device security" }
            }
          ]}
          showStepNumbers={true}
          title="Enterprise-Grade Security Explained Simply"
          description="Professional security tools protect big companies. Now you can use the same technology to protect yourself and your family from online threats."
          tag="Technical Tools Made Easy"
          tagIcon={Lock}
          tagAnimation="slide-up"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          ariaLabel="Enterprise security tools features"
          containerClassName="py-16 md:py-24"
          textBoxTitleClassName="text-4xl md:text-5xl font-bold text-foreground"
          featureTitleClassName="text-3xl md:text-4xl font-semibold text-foreground"
          featureDescriptionClassName="text-xl md:text-2xl text-foreground/80 leading-relaxed"
        />
      </div>

      <div id="tools" data-section="tools">
        <PricingCardOne
          title="Interactive Security Tools"
          description="Use these hands-on tools to check your security right now. Each tool is designed for easy use with clear explanations."
          tag="Try These Tools"
          tagIcon={Zap}
          tagAnimation="slide-up"
          plans={[
            {
              id: "1",              badge: "Popular",              badgeIcon: CheckCircle,
              price: "Free",              subtitle: "Boost Your Password Strength in 5 Minutes",              features: [
                "Test your password strength instantly",                "Get tips to make it stronger",                "Check as many passwords as you like",                "No information is saved"
              ]
            },
            {
              id: "2",              badge: "Essential",              badgeIcon: CheckCircle,
              price: "Free",              subtitle: "Check Website Safety Before You Click",              features: [
                "Find out if a website is safe before visiting",                "Check for known scams and malware",                "Get warnings about suspicious sites",                "Learn what makes a site trustworthy"
              ]
            },
            {
              id: "3",              badge: "Recommended",              badgeIcon: Sparkles,
              price: "Free",              subtitle: "Lock Down Your Privacy in 10 Minutes",              features: [
                "Step-by-step browser privacy settings review",                "App permissions audit on your phone",                "Social media privacy control walkthrough",                "Printable checklist to keep handy"
              ]
            },
            {
              id: "4",              badge: "Helpful",              badgeIcon: CheckCircle,
              price: "Free",              subtitle: "Protect Your Accounts with 2FA Today",              features: [
                "Learn what 2FA is and why it matters",                "Step-by-step setup for Gmail, Facebook, and more",                "Video tutorials for every major platform",                "Printable emergency backup codes"
              ]
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          ariaLabel="Interactive security tools"
          className="py-16 md:py-24"
          cardClassName="h-auto p-8 md:p-10 rounded-soft"
          badgeClassName="text-lg md:text-xl font-semibold"
          priceClassName="text-3xl md:text-4xl font-bold text-primary-cta mt-4"
          subtitleClassName="text-2xl md:text-3xl font-semibold text-foreground mt-4"
          featuresClassName="space-y-4 mt-6 text-lg md:text-xl"
          featureItemClassName="flex items-start gap-4"
          textBoxTitleClassName="text-4xl md:text-5xl font-bold text-foreground"
          textBoxDescriptionClassName="text-2xl md:text-3xl text-foreground/80 mt-4"
        />
      </div>

      <div id="quiz" data-section="quiz">
        <MetricCardOne
          title="Test Your Scam Knowledge"
          description="Take our interactive quiz to see how much you know about staying safe online. Track your progress and earn badges as you learn."
          tag="Learning Quiz"
          tagIcon={Brain}
          tagAnimation="slide-up"
          metrics={[
            {
              id: "1",              value: "10",              title: "Quiz Questions",              description: "Quick, practical scenarios you might encounter",              icon: HelpCircle
            },
            {
              id: "2",              value: "100",              title: "Possible Points",              description: "Track your learning progress over time",              icon: TrendingUp
            },
            {
              id: "3",              value: "5",              title: "Achievement Levels",              description: "Bronze, Silver, Gold, Platinum, Diamond",              icon: Award
            },
            {
              id: "4",              value: "∞",              title: "Retakes",              description: "Take the quiz as many times as you want",              icon: RefreshCw
            }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          ariaLabel="Scam knowledge quiz metrics"
          className="py-16 md:py-24"
          cardClassName="p-8 md:p-10 rounded-soft text-center"
          valueClassName="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary-cta to-accent bg-clip-text text-transparent"
          titleClassName="text-2xl md:text-3xl font-semibold text-foreground -mt-2"
          descriptionClassName="text-lg md:text-xl text-foreground/70 mt-4"
          textBoxTitleClassName="text-4xl md:text-5xl font-bold text-foreground"
          textBoxDescriptionClassName="text-2xl md:text-3xl text-foreground/80 mt-4"
        />
      </div>

      <div id="trust-signals" data-section="trust-signals">
        <SocialProofOne
          title="Trusted by Security Leaders"
          description="CyberSafe Seniors is aligned with and informed by the world's leading cybersecurity and consumer protection organizations."
          tag="Official Partners"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          logos={[
            "http://img.b2bpic.net/free-photo/elder-group-friends-partying_23-2150285507.jpg",            "http://img.b2bpic.net/free-photo/side-view-safety-man-monitorization_23-2148404061.jpg",            "http://img.b2bpic.net/free-vector/gradient-9-11-patriot-day-badges-collection_23-2149048478.jpg",            "http://img.b2bpic.net/free-photo/team-leader-showing-intern-how-use-machine-learning-optimize-data-center_482257-123770.jpg"
          ]}
          names={["AARP", "Federal Trade Commission", "FBI", "Cisco"]}
          textboxLayout="default"
          useInvertedBackground={false}
          speed={50}
          showCard={true}
          ariaLabel="Trust signals from security organizations"
          className="py-16 md:py-24"
          logoCardClassName="bg-card rounded-soft p-4 md:p-6"
          logoImageClassName="h-16 md:h-20 w-auto object-contain"
          textBoxTitleClassName="text-4xl md:text-5xl font-bold text-foreground"
          textBoxDescriptionClassName="text-2xl md:text-3xl text-foreground/80 mt-4"
        />
      </div>

      <div id="scam-report" data-section="scam-report">
        <ContactSplit
          tag="Report It"
          title="Report a Scam"
          description="Did you experience a scam or suspicious activity? Report it to the authorities. Your report helps protect other seniors and can lead to action against scammers."
          tagIcon={AlertTriangle}
          tagAnimation="slide-up"
          background={{ variant: "plain" }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-vector/blue-white-business-card-template_23-2147741401.jpg?_wi=1"
          mediaAnimation="slide-up"
          mediaPosition="right"
          inputPlaceholder="Not used - external links only"
          buttonText="Visit Reporting Sites"
          termsText="Report to: FBI IC3 (ic3.gov), FTC (reportfraud.ftc.gov), or local law enforcement. Have details ready: dates, amounts, and any contact information."
          ariaLabel="Report a scam section"
          className="py-16 md:py-24"
          containerClassName="max-w-6xl mx-auto px-4"
          titleClassName="text-4xl md:text-5xl font-bold text-foreground"
          descriptionClassName="text-2xl md:text-3xl text-foreground/80 mt-6"
          tagClassName="text-xl md:text-2xl font-semibold"
          buttonClassName="h-20 md:h-24 px-8 md:px-12 text-xl md:text-2xl font-semibold rounded-soft"
          termsClassName="text-lg md:text-xl text-foreground/70 mt-6 leading-relaxed"
        />
      </div>

      <div id="privacy-checkup" data-section="privacy-checkup">
        <FaqSplitText
          sideTitle="Privacy Checkup Tool"
          sideDescription="Follow these simple steps to check and improve your privacy settings across all your devices and accounts."
          faqs={[
            {
              id: "1",              title: "Browser Privacy Settings",              content: "<strong>Step 1: Clear Your History</strong> - Browsers remember every site you visit. Go to Settings → Privacy → Clear Browsing Data. Select 'All time' and check all boxes. Click Clear.<br /><br /><strong>Step 2: Turn On Privacy Mode</strong> - Use Private Browsing (Chrome), InPrivate (Edge), or Private Window (Firefox) for sensitive tasks like banking.<br /><br /><strong>Step 3: Check Cookies</strong> - Most browsers: Settings → Privacy → Cookies. Block third-party cookies to limit tracking."
            },
            {
              id: "2",              title: "Smartphone App Permissions",              content: "<strong>Step 1: Review What Apps Can Access</strong> - iPhone: Settings → Privacy → Location Services. Android: Settings → Apps → Permissions.<br /><br /><strong>Step 2: Disable Unnecessary Access</strong> - Does your calculator really need your location? Does a game need your contacts? Turn these off!<br /><br /><strong>Step 3: Check Microphone & Camera</strong> - Only messaging apps and video apps need these. Disable for all others."
            },
            {
              id: "3",              title: "Social Media Privacy Controls",              content: "<strong>Facebook Privacy Check:</strong> Settings → Privacy → Who can see your posts? Choose 'Friends Only'. Who can look you up? Choose 'Friends Only'. Who can message you? Choose 'Friends Only'.<br /><br /><strong>Gmail/Google Privacy:</strong> Visit myaccount.google.com → Data & Privacy → Review activity and sign-out options.<br /><br /><strong>Apple ID Privacy:</strong> Settings → [Your Name] → iCloud → Disable data you don't want shared."
            },
            {
              id: "4",              title: "Email Security Check",              content: "<strong>Gmail Account Recovery:</strong> Go to myaccount.google.com. Add a recovery phone number and backup email. This helps if you get locked out.<br /><br /><strong>Unsubscribe from Spam:</strong> Click the Unsubscribe link at the bottom of emails (for legitimate companies). For obvious spam, use the Spam button.<br /><br /><strong>Check Recent Activity:</strong> Gmail shows where you've signed in. Sign out of unrecognized locations."
            },
            {
              id: "5",              title: "Two-Factor Authentication",              content: "<strong>What It Is:</strong> Two-factor authentication requires two forms of ID: your password AND a code from your phone or authenticator app.<br /><br /><strong>Where to Enable It:</strong> Most important: Email, Banking, Social Media. Go to Security Settings and look for 'Two-Factor Authentication' or '2FA'.<br /><br /><strong>Save Your Backup Codes:</strong> Write them down and store in a safe place. These unlock your account if you lose your phone."
            }
          ]}
          faqsAnimation="slide-up"
          textPosition="left"
          useInvertedBackground={false}
          animationType="smooth"
          showCard={true}
          ariaLabel="Privacy checkup tool with steps"
          sideTitleClassName="text-4xl md:text-5xl font-bold text-foreground"
          sideDescriptionClassName="text-2xl md:text-3xl text-foreground/80 mt-6"
          accordionTitleClassName="text-2xl md:text-3xl font-semibold text-foreground p-6 md:p-8"
          accordionContentClassName="text-lg md:text-2xl text-foreground/80 p-6 md:p-8 leading-relaxed"
        />
      </div>

      <div id="about" data-section="about">
        <TestimonialAboutCard
          tag="Emergency Resources"
          tagIcon={PhoneOff}
          tagAnimation="slide-up"
          title="Stay Prepared with an Emergency Contact Card"
          description="Margaret, retired teacher"
          subdescription="Using our printable card saved me when I was confused about a call"
          icon={Heart}
          imageSrc="http://img.b2bpic.net/free-vector/blue-white-business-card-template_23-2147741401.jpg?_wi=2"
          imageAlt="Printable emergency contact card"
          mediaAnimation="slide-up"
          useInvertedBackground={false}
          ariaLabel="Emergency contact card information"
          className="py-16 md:py-24"
          cardClassName="rounded-soft border border-accent/30"
          titleClassName="text-4xl md:text-5xl font-bold text-foreground leading-tight"
          descriptionClassName="text-2xl md:text-3xl font-semibold text-primary-cta mt-4"
          subdescriptionClassName="text-xl md:text-2xl text-foreground/70 mt-2"
          contentClassName="p-8 md:p-12"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseCard
          logoText="CyberSafe Seniors"
          columns={[
            {
              title: "Lessons",              items: [
                { label: "Email Scams", href: "#lessons" },
                { label: "Phone Scams", href: "#lessons" },
                { label: "Social Media Safety", href: "#lessons" },
                { label: "Banking Fraud", href: "#lessons" }
              ]
            },
            {
              title: "Tools",              items: [
                { label: "Password Checker", href: "#tools" },
                { label: "Website Safety", href: "#tools" },
                { label: "Privacy Checkup", href: "#privacy-checkup" },
                { label: "2FA Guide", href: "#tools" }
              ]
            },
            {
              title: "Resources",              items: [
                { label: "Report a Scam", href: "https://ic3.gov" },
                { label: "FTC Alert", href: "https://reportfraud.ftc.gov" },
                { label: "FBI IC3", href: "https://ic3.gov" },
                { label: "Contact Us", href: "#scam-report" }
              ]
            },
            {
              title: "About",              items: [
                { label: "Our Mission", href: "#hero" },
                { label: "Partners", href: "#trust-signals" },
                { label: "Accessibility", href: "#" },
                { label: "Privacy Policy", href: "#" }
              ]
            }
          ]}
          copyrightText="© 2025 CyberSafe Seniors. Helping older adults stay safe online. All rights reserved."
          ariaLabel="Site footer with navigation"
          className="bg-background mt-12"
          logoTextClassName="text-3xl md:text-4xl font-bold text-primary-cta"
          columnTitleClassName="text-2xl md:text-3xl font-semibold text-foreground mb-4"
          columnItemClassName="text-lg md:text-2xl text-foreground/80 hover:text-primary-cta transition-colors mb-3"
          copyrightTextClassName="text-lg md:text-xl text-foreground/70"
        />
      </div>
    </ThemeProvider>
  );
}
