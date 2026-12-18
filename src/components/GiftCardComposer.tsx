"use client";

import { useState } from "react";
import { Check, Copy, Mail, MessageSquare } from "lucide-react";
import { BUSINESS, GIFT_IDEAS } from "@/data/site";

type DeliveryMode = "email" | "retrait";

export function GiftCardComposer() {
  const [senderName, setSenderName] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [selectedGift, setSelectedGift] = useState<string>(GIFT_IDEAS[0].label);
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>("email");
  const [copied, setCopied] = useState(false);

  const deliveryLabel =
    deliveryMode === "email"
      ? "Envoi par e-mail (règlement par virement sur RIB professionnel)"
      : "Retrait à l'espace massage à Téthieu (sur RDV de 15 min · chèque ou espèces)";

  const messageText = [
    "Bonjour Alizée,",
    "",
    "Je souhaiterais commander une carte cadeau Les énergies d'Alizée :",
    `• De la part de : ${senderName.trim() || "[Votre nom et prénom]"}`,
    `• Pour : ${recipientName.trim() || "[Nom et prénom du bénéficiaire]"}`,
    `• Soin ou valeur souhaitée : ${selectedGift.trim() || "[Soin ou montant]"}`,
    `• Mode de remise : ${deliveryLabel}`,
    "",
    "Merci beaucoup et belle journée !",
  ].join("\n");

  const mailtoHref = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(
    "Demande de carte cadeau — Les énergies d'Alizée"
  )}&body=${encodeURIComponent(messageText)}`;

  const smsHref = `${BUSINESS.smsHref}?&body=${encodeURIComponent(
    messageText
  )}`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(messageText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="rounded-2xl border border-[#1C3128]/12 bg-white p-6 sm:p-8">
      <div className="mb-6">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9C8763]">
          Demande rapide
        </p>
        <h2 className="mt-1 font-display text-3xl text-[#1C3128] sm:text-4xl">
          Préparer votre demande de carte cadeau
        </h2>
        <p className="mt-2 text-sm text-[#4A5851]">
          Renseignez les 4 informations demandées par Alizée : votre e-mail ou
          SMS se prépare automatiquement.
        </p>
      </div>

      {/* Quick preset ideas */}
      <div className="mb-6">
        <span className="block text-xs font-medium uppercase tracking-[0.12em] text-[#4A5851]">
          Sélection rapide d&apos;une idée cadeau
        </span>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {GIFT_IDEAS.map((idea) => {
            const active = selectedGift === idea.label;
            return (
              <button
                key={idea.label}
                type="button"
                onClick={() => setSelectedGift(idea.label)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-[#1C3128] text-[#F5F6F2]"
                    : "border border-[#1C3128]/15 bg-[#F5F6F2] text-[#17221D] hover:bg-[#EAEFE9]"
                }`}
              >
                {idea.label} · {idea.price}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Form inputs */}
        <div className="space-y-4 lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="gift-sender"
                className="block text-xs font-medium text-[#17221D]"
              >
                1. Personne qui offre (Nom &amp; prénom)
              </label>
              <input
                id="gift-sender"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Ex. Camille Martin"
                className="mt-1.5 w-full rounded-lg border border-[#1C3128]/18 bg-[#F5F6F2]/60 px-3.5 py-2.5 text-sm text-[#17221D] placeholder:text-[#4A5851]/60 focus:border-[#1C3128] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="gift-recipient"
                className="block text-xs font-medium text-[#17221D]"
              >
                2. Bénéficiaire (Nom &amp; prénom)
              </label>
              <input
                id="gift-recipient"
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="Ex. Sophie Martin"
                className="mt-1.5 w-full rounded-lg border border-[#1C3128]/18 bg-[#F5F6F2]/60 px-3.5 py-2.5 text-sm text-[#17221D] placeholder:text-[#4A5851]/60 focus:border-[#1C3128] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="gift-choice"
              className="block text-xs font-medium text-[#17221D]"
            >
              3. Soin ou valeur souhaitée
            </label>
            <input
              id="gift-choice"
              type="text"
              value={selectedGift}
              onChange={(e) => setSelectedGift(e.target.value)}
              placeholder="Ex. Rituel Voyage Crânien 1h (80 €) ou montant libre"
              className="mt-1.5 w-full rounded-lg border border-[#1C3128]/18 bg-[#F5F6F2]/60 px-3.5 py-2.5 text-sm text-[#17221D] placeholder:text-[#4A5851]/60 focus:border-[#1C3128] focus:bg-white focus:outline-none"
            />
          </div>

          <fieldset>
            <legend className="text-xs font-medium text-[#17221D]">
              4. Mode de remise souhaité
            </legend>
            <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
              <label
                className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3.5 text-sm transition-colors ${
                  deliveryMode === "email"
                    ? "border-[#1C3128] bg-[#EAEFE9]/65 text-[#17221D]"
                    : "border-[#1C3128]/15 bg-white text-[#4A5851] hover:border-[#1C3128]/35"
                }`}
              >
                <input
                  type="radio"
                  name="delivery-mode"
                  value="email"
                  checked={deliveryMode === "email"}
                  onChange={() => setDeliveryMode("email")}
                  className="mt-1 accent-[#1C3128]"
                />
                <span>
                  <strong className="block font-medium text-[#17221D]">
                    Envoi par e-mail
                  </strong>
                  <span className="text-xs text-[#4A5851]">
                    Virement sur RIB pro transmis par Alizée
                  </span>
                </span>
              </label>

              <label
                className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3.5 text-sm transition-colors ${
                  deliveryMode === "retrait"
                    ? "border-[#1C3128] bg-[#EAEFE9]/65 text-[#17221D]"
                    : "border-[#1C3128]/15 bg-white text-[#4A5851] hover:border-[#1C3128]/35"
                }`}
              >
                <input
                  type="radio"
                  name="delivery-mode"
                  value="retrait"
                  checked={deliveryMode === "retrait"}
                  onChange={() => setDeliveryMode("retrait")}
                  className="mt-1 accent-[#1C3128]"
                />
                <span>
                  <strong className="block font-medium text-[#17221D]">
                    Retrait sur place
                  </strong>
                  <span className="text-xs text-[#4A5851]">
                    Sur RDV de 15 min · Chèque ou espèces
                  </span>
                </span>
              </label>
            </div>
          </fieldset>
        </div>

        {/* Live preview & actions */}
        <div className="flex flex-col justify-between rounded-xl border border-[#1C3128]/12 bg-[#F5F6F2] p-5 lg:col-span-5">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#4A5851]">
              Aperçu du message prêt à envoyer
            </p>
            <pre className="mt-3 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#17221D]">
              {messageText}
            </pre>
          </div>

          <div className="mt-5 flex flex-col gap-2.5 border-t border-[#1C3128]/12 pt-4">
            <a
              href={mailtoHref}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1C3128] px-4 py-2.5 text-sm font-medium text-[#F5F6F2] transition-colors hover:bg-[#14251E]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Préparer l&apos;e-mail
            </a>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={smsHref}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#1C3128]/20 bg-white px-3 py-2.5 text-xs font-medium text-[#1C3128] transition-colors hover:bg-[#EAEFE9]"
              >
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                Préparer le SMS
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#1C3128]/20 bg-white px-3 py-2.5 text-xs font-medium text-[#1C3128] transition-colors hover:bg-[#EAEFE9]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#1C3128]" aria-hidden="true" />
                    Copié
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copier le texte
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
