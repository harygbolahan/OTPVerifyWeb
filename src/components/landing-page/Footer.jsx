import { Link } from "react-router-dom";
import { Mail, ArrowUpRight, MessageCircle, Send, Hash } from "lucide-react";
import { useSiteConfig } from "@/contexts/SiteConfigContext";
import { useSiteColors } from "@/hooks/useSiteColors";

const Footer = () => {
  const { config } = useSiteConfig();
  const colors = useSiteColors();

  const socialLinks = [
    { icon: MessageCircle, url: config.whatsapp, label: "WhatsApp" },
    { icon: Hash, url: config.instagram, label: "Instagram" },
    { icon: Hash, url: config.tikTok, label: "TikTok" },
    { icon: Hash, url: config.x, label: "X" },
    { icon: Send, url: config.telegram, label: "Telegram" },
  ].filter((link) => link.url && link.url.trim() !== "");

  return (
    <footer className="bg-[#191a2d] text-white py-24 px-6 overflow-hidden">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="space-y-8">
            <div className="flex items-center gap-3 group">
              <div
                className="w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-xl group-hover:scale-110 group-hover:rotate-6 transition-transform"
                style={{
                  backgroundColor: colors.primary,
                  boxShadow: `0 8px 24px ${colors.primary}66`,
                }}
              >
                {config.siteName.charAt(0).toUpperCase()}
              </div>
              <span
                className="text-2xl font-bold font-status tracking-tight transition-colors"
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = colors.primary)
                }
                onMouseLeave={(e) => (e.currentTarget.style.color = "white")}
              >
                {config.siteName}
              </span>
            </div>
            <p className="text-white/50 text-lg font-body leading-relaxed max-w-xs">
              {config.siteFooterText}
            </p>
            {socialLinks.length > 0 && (
              <div className="flex gap-4">
                {socialLinks.map((social, i) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={i}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:bg-white hover:text-[#191a2d] hover:border-white transition-all transform hover:-translate-y-1"
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          <div>
            <h4
              className="text-[10px] font-bold tracking-[0.4em] uppercase mb-10 font-mono"
              style={{ color: colors.primary }}
            >
              Quick Links
            </h4>
            <ul className="space-y-6">
              {[
                { name: "Dashboard", path: "/dashboard" },
                { name: "Buy Numbers", path: "/buy" },
                { name: "Referral", path: "/referral" },
                { name: "API Docs", path: "/api-docs" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-white/50 hover:text-white transition-colors flex items-center gap-2 group text-lg font-body"
                  >
                    {link.name}
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4
              className="text-[10px] font-bold tracking-[0.4em] uppercase mb-10 font-mono"
              style={{ color: colors.primary }}
            >
              Information
            </h4>
            <ul className="space-y-6">
              {[
                { name: "Privacy Policy", path: "/privacy-policy" },
                { name: "Terms of Service", path: "/terms-of-service" },
                { name: "Refund Policy", path: "/refund-policy" },
                { name: "FAQ", path: "/faq" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-white/50 hover:text-white transition-colors text-lg font-body"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4
              className="text-[10px] font-bold tracking-[0.4em] uppercase mb-10 font-mono"
              style={{ color: colors.primary }}
            >
              Contact
            </h4>
            <div className="space-y-8">
              <a
                href={`mailto:support@${config.siteName.toLowerCase()}.com`}
                className="block group"
              >
                <div className="flex items-center gap-3 mb-2">
                  <Mail size={18} style={{ color: colors.primary }} />
                  <span className="text-white/50 group-hover:text-white transition-colors font-mono uppercase tracking-widest text-[10px]">
                    Email Us
                  </span>
                </div>
                <p className="text-xl font-bold font-status">
                  support@{config.siteName.toLowerCase()}.com
                </p>
              </a>
              <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                <p className="text-sm text-white/40 leading-relaxed font-body">
                  Global verification mesh active across 150+ operational nodes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
