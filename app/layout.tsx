import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Contact Manager",
  description: "Simple first Project",
};

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en">
//       <body>
//         <div>
//           {children}
//         </div>
//       </body>
//     </html>
//   );
// }

const RootLayout = (props: { children: React.ReactNode }) => {
// const RootLayout = ({ children }: { children: React.ReactNode }) => { //destructuring based  
// props: Readonly<{ children: React.ReactNode }> //adding property to remove changing of variables
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-gray-50">{props.children}</div>
      </body>
    </html>
  );
};

export default RootLayout;
