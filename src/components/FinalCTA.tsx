import { ContactForm } from "@/components/ContactForm";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function FinalCTA() {
  return (
    <Section className="bg-[#F3F1EC] py-12 sm:py-16 lg:py-20" id="contacts">
      <Container>
        <div className="grid gap-8 rounded-xl bg-gradient-to-br from-[#2F4A3C] to-[#101312] p-6 text-[#F3F1EC] shadow-xl sm:p-9 lg:grid-cols-2 lg:items-center lg:p-12">
          <div>
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">Готовы обсудить ваш проект?</h2>
            <p className="mt-5 max-w-xl leading-7 text-[#F3F1EC]/80">Ремонт, строительство и благоустройство в Нижнем Новгороде и области. Обсудим задачу, этапы и предварительную оценку.</p>
          </div>
          <ContactForm />
        </div>
      </Container>
    </Section>
  );
}
