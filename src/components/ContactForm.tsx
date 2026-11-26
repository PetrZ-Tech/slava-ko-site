"use client";

import { useState, type FormEvent } from "react";

const enabled = process.env.NEXT_PUBLIC_LEADS_ENABLED === "1";
const field = "min-h-11 w-full rounded-md border border-[#2F4A3C]/25 bg-white px-3 py-2 text-[#2B2B2B] disabled:bg-[#F3F1EC]";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!enabled || status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!form.reportValidity()) return;
    setStatus("sending");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") ?? "").trim(),
          phone: String(data.get("phone") ?? "").trim(),
          workType: String(data.get("workType") ?? ""),
          comment: String(data.get("comment") ?? "").trim(),
          consent: data.get("consent") === "on",
          website: String(data.get("website") ?? ""),
        }),
      });
      if (!response.ok || (await response.json()).ok !== true) throw new Error("Lead not accepted");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={submit} className="rounded-lg bg-[#FCFBF8] p-6 text-[#2B2B2B] sm:p-8">
      <h3 className="text-xl font-semibold text-[#2F4A3C]">Оставить заявку</h3>
      {!enabled && <p className="mt-3 text-sm leading-6 text-[#6D6A64]">Форма пока не подключена. Отправка будет доступна после согласования контактов и обработки персональных данных.</p>}
      <fieldset disabled={!enabled || status === "sending"} className="mt-5 grid gap-4 disabled:opacity-65">
        <label className="grid gap-1 text-sm font-medium">Имя<input className={field} name="name" autoComplete="name" required maxLength={100} placeholder="Ваше имя"/></label>
        <label className="grid gap-1 text-sm font-medium">Телефон<input className={field} type="tel" name="phone" autoComplete="tel" required minLength={7} maxLength={24} placeholder="+7 ___ ___-__-__"/></label>
        <label className="grid gap-1 text-sm font-medium">Тип работ<select className={field} name="workType" required defaultValue=""><option value="" disabled>Выберите направление</option><option>Ремонт и отделка</option><option>Благоустройство</option><option>Строительство дома</option><option>Консультация</option></select></label>
        <label className="grid gap-1 text-sm font-medium">Комментарий<textarea className={field} name="comment" maxLength={2000} rows={3} placeholder="Расскажите о задаче"/></label>
        <div aria-hidden="true" className="hidden"><label>Website<input name="website" autoComplete="off" tabIndex={-1}/></label></div>
        {enabled && <label className="flex items-start gap-2 text-xs leading-5"><input className="mt-1" type="checkbox" name="consent" required/><span>Согласен на обработку персональных данных согласно <a className="underline" href="/privacy">политике конфиденциальности</a>.</span></label>}
        <button type="submit" className="min-h-12 rounded-md bg-[#2F4A3C] px-4 py-3 font-semibold text-white disabled:cursor-not-allowed">{status === "sending" ? "Отправляем..." : "Отправить заявку"}</button>
      </fieldset>
      <p role="status" className="mt-3 text-sm leading-6">{status === "success" ? "Заявка отправлена." : status === "error" ? "Не удалось отправить заявку. Ваши данные остались в форме. Повторите попытку." : ""}</p>
    </form>
  );
}
