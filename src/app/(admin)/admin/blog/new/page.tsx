import { Metadata } from "next";
import NewPostClient from "./NewPostClient";

export const metadata: Metadata = { title: "Шинэ нийтлэл - Admin" };

export default function NewBlogPostPage() {
  return <NewPostClient />;
}
