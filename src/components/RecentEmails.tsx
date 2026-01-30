"use client";

import {
  ChevronRight,
  RotateCw,
  MoreHorizontal,
  Sparkles,
  ChevronDown,
  Check,
  Search,
} from "lucide-react";
import { ROUTES } from "@/app/routes";
import Link from "next/link";
import { cn } from "@/lib/utils";
import Image from "next/image";

export function RecentEmails() {
  return (
    <div className="flex-1 flex flex-col h-screen bg-zinc-50/50 overflow-hidden">
      {/* Top Bar with Search */}
      <header className="flex items-center justify-between px-8 py-4 bg-white border-b border-zinc-100">
        <div className="flex items-center gap-4 flex-1">
          <div className="relative w-full max-w-xl">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <div className="w-5 h-5 flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-blue-400 to-purple-500 blur-[2px] opacity-70" />
              </div>
            </div>
            <input
              type="text"
              placeholder="Digite aqui para fazer uma pergunta ou buscar algo..."
              className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-zinc-200 transition-all"
            />
          </div>
        </div>
        <div className="flex items-center gap-3">
          {/* Right side actions if any */}
        </div>
      </header>

      {/* Main Content Scroll Area */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-zinc-500">
            <Link
              href={ROUTES.home}
              className="hover:text-zinc-900 transition-colors"
            >
              Caixa de entrada
            </Link>
            <ChevronRight size={14} />
            <span className="font-medium text-zinc-900">Últimos e-mails</span>
          </div>

          {/* Summary Card */}
          <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm p-6 space-y-6">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-zinc-900 font-semibold text-lg">
                  <Sparkles size={20} className="fill-zinc-900" />
                  <h3>Resumo dos últimos e-mails</h3>
                </div>
                <p className="text-zinc-500">
                  Nos últimos 2 dias, você recebeu 3 e-mails.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {/* Section 1 */}
              <div className="bg-zinc-50 rounded-xl p-4">
                <h4 className="font-medium text-zinc-900 mb-2">Design e UX</h4>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-zinc-200 overflow-hidden shrink-0">
                    <Image
                      src="https://github.com/shadcn.png"
                      alt="Avatar"
                      width={32}
                      height={32}
                    />
                  </div>
                  <div className="space-y-2 text-sm text-zinc-600">
                    <p className="font-medium text-zinc-900 underline">
                      Desenvolvimento de Interface para o Projeto de IA
                    </p>
                    <ul className="list-disc list-inside space-y-1 ml-1">
                      <li>
                        Trabalhou no design da tela de inbox, repensando e
                        refinando a interface
                      </li>
                      <li>
                        Criou diferentes opções de interface (Básica, &quot;IA
                        básica&quot; e &quot;avançado&quot;) para personalizar a
                        experiência do usuário
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Section 2 */}
              <div className="bg-zinc-50 rounded-xl p-4">
                <h4 className="font-medium text-zinc-900 mb-2">Entregáveis</h4>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-zinc-200 overflow-hidden shrink-0">
                    <Image
                      src="https://github.com/shadcn.png"
                      alt="Avatar"
                      width={32}
                      height={32}
                    />
                  </div>
                  <div className="space-y-2 text-sm text-zinc-600">
                    <p className="font-medium text-zinc-900 underline">
                      Designs Prontos
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center pt-2">
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-zinc-200 rounded-full text-sm font-medium text-zinc-600 hover:bg-zinc-50 transition-colors shadow-sm">
                Ler mais
                <ChevronDown size={14} />
              </button>
            </div>
          </div>

          {/* Actions Bar */}
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3">
              <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-zinc-200 text-zinc-400 hover:text-zinc-600 hover:bg-zinc-50 transition-colors">
                <div className="w-4 h-4 rounded border border-current" />
              </button>
              <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-zinc-200 text-zinc-400 hover:text-zinc-600 hover:bg-zinc-50 transition-colors">
                <RotateCw size={16} />
              </button>
            </div>
            <button className="w-8 h-8 flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md">
              <div className="w-3 h-3 rounded-full bg-white/30" />
            </button>
          </div>

          {/* List */}
          <div className="space-y-3">
            <ListItem
              name="Davi Marson"
              time="1 minuto atrás"
              message="Compartilhou o plano da reunião de equipe do próximo mês, incluindo datas e destaques da agenda."
              avatar="https://github.com/shadcn.png"
              source="slack"
            />
            <ListItem
              name="Fábio"
              time="25 minutos atrás"
              message="Pescador é resgatado agarrado a porta de geladeira após sobreviver a naufrágio e passar horas à deriva"
              avatar="https://github.com/shadcn.png"
              source="gmail"
            />
            <ListItem
              name="Gabriel Poppi"
              time="1 hora atrás"
              message="Compartilhou o plano da reunião de equipe do próximo mês, incluindo datas e destaques da agenda."
              avatar="https://github.com/shadcn.png"
              source="whatsapp"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function ListItem({
  name,
  time,
  message,
  avatar,
  source,
}: {
  name: string;
  time: string;
  message: string;
  avatar: string;
  source: "slack" | "gmail" | "whatsapp";
}) {
  return (
    <div className="bg-white rounded-xl p-4 flex items-start gap-4 border border-transparent hover:border-zinc-200 hover:shadow-sm transition-all group">
      <div className="relative shrink-0">
        <Image
          src={avatar}
          alt={name}
          width={40}
          height={40}
          className="rounded-full"
        />
        {/* Status indicator could go here */}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="font-semibold text-zinc-900 text-sm">{name}</span>
          <span className="text-zinc-400 text-xs">• {time}</span>
        </div>
        <p className="text-zinc-600 text-sm truncate pr-8">{message}</p>
      </div>
      <div className="shrink-0 flex items-center justify-center w-8 h-8">
        {source === "slack" && <SlackIcon />}
        {source === "gmail" && <GmailIcon />}
        {source === "whatsapp" && <WhatsappIcon />}
      </div>
    </div>
  );
}

function SlackIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-5 h-5"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5.042 15.123a2.52 2.52 0 0 1-2.52 2.52 2.52 2.52 0 0 1-2.52-2.52 2.52 2.52 0 0 1 2.52-2.52h2.52v2.52Zm.84 0a2.52 2.52 0 0 1 2.52 2.52v2.52a2.52 2.52 0 0 1-2.52 2.52 2.52 2.52 0 0 1-2.52-2.52v-2.52Zm0-5.88a2.52 2.52 0 0 1-2.52 2.52 2.52 2.52 0 0 1-2.52-2.52 2.52 2.52 0 0 1 2.52-2.52h2.52v2.52Zm.84 0a2.52 2.52 0 0 1 2.52-2.52V4.201a2.52 2.52 0 0 1 2.52-2.52 2.52 2.52 0 0 1 2.52 2.52v2.52h-5.04Zm5.88 5.88a2.52 2.52 0 0 1 2.52-2.52 2.52 2.52 0 0 1 2.52 2.52v2.52a2.52 2.52 0 0 1-2.52 2.52h-2.52v-2.52Zm-.84 0a2.52 2.52 0 0 1-2.52-2.52v-2.52a2.52 2.52 0 0 1 2.52-2.52 2.52 2.52 0 0 1 2.52 2.52v2.52Zm0-5.88a2.52 2.52 0 0 1 2.52 2.52 2.52 2.52 0 0 1 2.52 2.52h-2.52V9.243Zm-.84 0a2.52 2.52 0 0 1-2.52 2.52v2.52a2.52 2.52 0 0 1-2.52 2.52 2.52 2.52 0 0 1 2.52-2.52v-2.52h5.04Z"
        fill="currentColor"
        className="text-zinc-400"
        style={{ fill: "#4A154B" }}
      />
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx="4"
        fill="#E01E5A"
        className="hidden"
      />
      <path d="M6 15.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z" fill="#E01E5A" />
      <path
        d="M6 10.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z"
        fill="#E01E5A"
        opacity="0.01"
      />
      {/* Replaced with a simpler SVG structure for direct use or Lucide if available. Using the colors from design context. */}
      <path
        d="M5.5 11.5A2.5 2.5 0 1 0 5.5 16.5A2.5 2.5 0 0 0 5.5 11.5Z"
        fill="#E01E5A"
      />
      <path
        d="M11.5 16.5A2.5 2.5 0 1 0 6.5 16.5L6.5 16.5L6.5 16.5L6.5 14L11.5 14L11.5 16.5Z"
        fill="#E01E5A"
      />
      <path d="M16 5.5a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0z" fill="#E01E5A" />
      {/* Simplify to just circles for now as custom SVG is hard to get right without source */}
      <circle cx="12" cy="12" r="10" fill="#4A154B" />
      <path d="M6 14.5a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0" fill="#E01E5A" />
      <path d="M14.5 14.5a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0" fill="#36C5F0" />
      <path d="M14.5 9.5a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0" fill="#2EB67D" />
      <path d="M6 9.5a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0" fill="#ECB22E" />
    </svg>
  );
}

function GmailIcon() {
  return (
    <div className="w-5 h-5 flex items-center justify-center">
      <svg viewBox="0 0 24 24" className="w-full h-full">
        <path
          d="M22 6C22 4.9 21.1 4 20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6ZM20 6L12 11L4 6H20ZM20 18H4V8L12 13L20 8V18Z"
          fill="#EA4335"
        />
      </svg>
    </div>
  );
}

function WhatsappIcon() {
  return (
    <div className="w-5 h-5 flex items-center justify-center">
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="#25D366">
        <path d="M12.031 2C6.509 2 2 6.471 2 11.954c0 1.761.458 3.425 1.258 4.904L2 22l5.319-1.383A9.974 9.974 0 0 0 12.03 22c5.521 0 10.031-4.471 10.031-9.954C22.064 6.562 17.553 2.08 12.031 2zM12.03 16.48c-1.895 0-3.666-.528-5.215-1.446l-2.486.646.666-2.408a8.397 8.397 0 0 1 8.525 8.136c4.685 0 8.48-3.795 8.48-8.48s-3.795-8.48-8.48-8.48a8.48 8.48 0 0 1 8.48 8.48c0 4.685-3.795 8.48-8.48 8.48zm5.07-6.305c-.276-.138-1.636-.807-1.889-.9-.253-.092-.437-.138-.62.138-.184.276-.713.9-.875 1.084-.161.184-.322.207-.598.069a7.518 7.518 0 0 1-2.215-1.365 8.3 8.3 0 0 1-1.534-1.912c-.161-.276-.017-.425.121-.563.125-.125.276-.322.414-.483.138-.161.184-.276.276-.46.092-.184.046-.345-.023-.483-.069-.138-.62-1.493-.85-2.045-.224-.54-.451-.467-.62-.475-.161-.008-.345-.008-.529-.008-.184 0-.483.069-.736.345-.253.276-.966.942-.966 2.298 0 1.356.989 2.666 1.127 2.85.138.184 1.944 2.964 4.71 4.159 1.944.839 2.698.839 3.655.702.736-.105 1.636-.667 1.866-1.31.23-.644.23-1.196.161-1.311-.069-.115-.253-.184-.529-.322z" />
      </svg>
    </div>
  );
}
