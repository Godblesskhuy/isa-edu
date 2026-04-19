import { Metadata } from "next";
import { UnsubscribeClient } from "./UnsubscribeClient";

export const metadata: Metadata = { title: "Бүртгэлээс гарах" };

interface Props {
  params: { token: string };
}

export default function UnsubscribePage({ params }: Props) {
  return <UnsubscribeClient token={params.token} />;
}
