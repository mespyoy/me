import ContactForm from "@/components/contact/ContactForm";
import SocialLinks from "@/components/contact/SocialLinks";

export default function Contact() {
  return (
    <section className="py-20 md:py-28">
      <div className="container">
        <div className="max-w-3xl mb-16">
          <span className="text-sm tracking-widest uppercase text-brick-500 font-medium">
            联系
          </span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-3 tracking-tight">
            开始一次合作
          </h1>
          <p className="text-lg text-charcoal-600 mt-6 leading-relaxed">
            有项目想要合作？或者只是想打个招呼？
            欢迎随时通过以下方式联系我，我会尽快回复。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-7">
            <div className="bg-cream-50 p-8 md:p-10 border border-cream-200">
              <h2 className="font-display text-2xl font-semibold mb-8">发送消息</h2>
              <ContactForm />
            </div>
          </div>

          <div className="lg:col-span-5">
            <SocialLinks />
          </div>
        </div>
      </div>
    </section>
  );
}
