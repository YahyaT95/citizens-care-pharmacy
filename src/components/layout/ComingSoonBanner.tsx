import { siteConfig } from "@/lib/config-loader";

export default function ComingSoonBanner() {
  if (!siteConfig.comingSoon) return null;

  const { contact: { address } } = siteConfig;

  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center px-4 bg-white/55 backdrop-blur-sm">
      {/* Gradient border wrapper */}
      <div
        className="p-[3px] rounded-3xl shadow-2xl w-full max-w-md"
        style={{ background: "linear-gradient(135deg, #255418 0%, #C8960C 100%)" }}
      >
        <div className="bg-white rounded-[22px] px-8 py-10 text-center">

          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-7"
            style={{ background: "linear-gradient(135deg, #255418 0%, #C8960C 100%)" }}
          >
            <span aria-hidden="true">✦</span>
            Coming Soon
            <span aria-hidden="true">✦</span>
          </div>

          {/* Heading */}
          <h2 className="text-4xl font-extrabold leading-tight mb-4">
            <span style={{ color: "#255418" }}>Great Health</span>
            <br />
            <span style={{ color: "#C8960C" }}>Ahead!</span>
          </h2>

          {/* Body */}
          <p className="text-gray-500 text-sm leading-relaxed mb-7 max-w-xs mx-auto">
            We're so excited to be opening soon right here in Westland, MI.
            Our team is getting everything ready to bring you personalized,
            neighborhood pharmacy care you'll love.
          </p>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-7">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-200 to-gray-200" />
            <span className="text-xl" aria-hidden="true">💊</span>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent via-gray-200 to-gray-200" />
          </div>

          {/* Address */}
          <p className="text-gray-500 text-xs">
            {address.street} · {address.city}, {address.state} {address.zip}
          </p>

        </div>
      </div>
    </div>
  );
}

