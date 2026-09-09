import './globals.css';
import "bootstrap/dist/css/bootstrap.min.css";

import Header from '../Components/Header/Header.js';

export const metadata = {
  title: 'CodingVeda',
  description:
    'Learn Programming, Web Development, Computer Science and Technology with CodingVeda.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>


        <Header />

        <main>
          {children}
        </main>
      </body>
    </html>
  );
}