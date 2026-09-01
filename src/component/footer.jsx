import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="border-t border-gray-200 py-12 text-center bg-black-forest-500 px-25 py-20 text-cornsilk-500">

            <div className="flex justify-center gap-8">
                <Link to="/about">About</Link>
                <Link to="/blog">Blog</Link>
                <Link to="/jobs">Jobs</Link>
                <Link to="/press">Press</Link>
                <Link to="/accessibility">Accessibility</Link>
                <Link to="/partners">Partners</Link>
            </div>

        <div className="mt-8 flex justify-center gap-6 text-xl">
            <a href="https://facebook.com">🔵</a>
            <a href="https://instagram.com">📷</a>
            <a href="https://x.com">𝕏</a>
            <a href="https://github.com">🐙</a>
            <a href="https://youtube.com">▶️</a>
        </div>

            <p className="mt-8 text-sm text-gray-500">
                © 2026 Your Company, Inc. All rights reserved.
            </p>

        </footer>
    );
}