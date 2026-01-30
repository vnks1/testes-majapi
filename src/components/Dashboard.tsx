"use client";

import {
  Search,
  ArrowRight,
  AlertTriangle,
  MessageSquareText,
  Mail,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { ROUTES } from "@/app/routes";

export function Dashboard() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-screen p-8 relative overflow-hidden">
      {/* Background decorations if any */}

      <div className="w-full max-w-4xl flex flex-col items-center gap-12 z-10">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center gap-6">
          {/* Gradient Orb Placeholder */}
          <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 shadow-2xl blur-sm animate-pulse">
            <div className="absolute inset-0 bg-white/20 rounded-full blur-xl transform scale-110" />
            <div className="absolute inset-2 bg-gradient-to-tr from-cyan-300 via-blue-500 to-purple-600 rounded-full opacity-80" />
          </div>

          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-zinc-900">
              Bom dia, Ítalo
            </h1>
            <p className="text-lg text-zinc-500">
              Estamos aqui para facilitar seu dia.
            </p>
          </div>
        </div>

        {/* Search Input */}
        <div className="w-full max-w-2xl relative group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-zinc-400">
            <div className="w-5 h-5 flex items-center justify-center">
              <span className="text-xl">✨</span>{" "}
              {/* Sparkle icon placeholder */}
            </div>
          </div>
          <input
            type="text"
            placeholder="Como posso te ajudar?"
            className="w-full py-4 pl-12 pr-14 rounded-2xl border border-zinc-200 bg-white shadow-sm text-zinc-800 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-200 transition-all text-lg"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-zinc-900 text-white rounded-xl hover:bg-zinc-800 transition-colors">
            <ArrowRight size={20} />
          </button>
        </div>

        {/* Suggestions Grid */}
        <div className="w-full max-w-4xl space-y-4">
          <h3 className="text-sm font-medium text-zinc-500 uppercase tracking-wider pl-1">
            Sugestões para agora:
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SuggestionCard
              icon={<AlertTriangle size={20} />}
              title="Mensagens que podem exigir resposta"
              details="exibir resposta"
              variant="default"
            />
            <SuggestionCard
              icon={<MessageSquareText size={20} />}
              title="Resumo dos últimos emails recebidos"
              variant="default"
              href={ROUTES.inbox}
            />
            <SuggestionCard
              icon={<Mail size={20} />}
              title="Últimos e-mails relacionados a reuniões"
              variant="default"
            />
            <SuggestionCard
              icon={
                <div className="relative">
                  <Mail size={20} />
                  <div className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white translate-x-1/2 -translate-y-1/2" />
                </div>
              }
              title="Mensagens aguardando respostas"
              variant="default"
            />
          </div>
        </div>

        {/* Footer Action */}
        <div className="pt-8">
          <Link
            href={ROUTES.inbox}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-zinc-200 shadow-sm hover:shadow-md transition-all text-zinc-700 font-medium group"
          >
            Ir para caixa de entrada
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}

function SuggestionCard({
  icon,
  title,
  details,
  variant = "default",
  href,
}: {
  icon: React.ReactNode;
  title: string;
  details?: string;
  variant?: "default" | "warning";
  href?: string;
}) {
  const content = (
    <>
      <div className="text-zinc-500 mb-4 group-hover:text-zinc-800 transition-colors">
        {icon}
      </div>
      <div>
        <p className="text-zinc-700 font-medium leading-snug group-hover:text-zinc-900">
          {title}
        </p>
      </div>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="p-6 rounded-2xl bg-zinc-50 hover:bg-zinc-100 transition-colors cursor-pointer border border-transparent hover:border-zinc-200 group flex flex-col justify-between min-h-[140px]"
      >
        {content}
      </Link>
    );
  }

  return (
    <div className="p-6 rounded-2xl bg-zinc-50 hover:bg-zinc-100 transition-colors cursor-pointer border border-transparent hover:border-zinc-200 group flex flex-col justify-between min-h-[140px]">
      {content}
    </div>
  );
}
