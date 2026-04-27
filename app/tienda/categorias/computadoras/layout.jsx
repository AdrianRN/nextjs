export default function ComputadorasLayout({ children }) {
    return <>
        <nav>
            <ul>
                <li>PC MSI</li>
                <li>PC Cyberpuerta</li>
            </ul>
        </nav>

        {children}
    </>
}