import Navbar from "../components/Navbar";

export const metadata = {
    title: 'Adrian RN Web',
    description: 'Esta es la pagina principal de mi tienda',
    'keywoards': 'tienda, online, ecomerce'
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <Navbar />
                {children}
            </body>
        </html>
    );
}