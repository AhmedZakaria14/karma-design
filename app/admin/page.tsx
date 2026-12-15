import Editor from "./Editor";
import "./admin.css";
export const metadata = {
  title: "إدارة الموقع",
  robots: { index: false, follow: false },
};
export default function Page() {
  return <Editor />;
}
