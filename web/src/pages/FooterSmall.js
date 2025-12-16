import { Link } from "react-router-dom";

const FooterSmall = () => {
    return (
        <nav className="home__container__nav--sn flex flex-col items-center justify-center gap-4">
            <p className="text-center w-full">Follow us !</p>
            <div className="flex items-center justify-center gap-4">
                <Link to="https://x.com/TenexaGroupe" target="_blank" rel="noopener noreferrer">
                    <img 
                        src="/assets/img/icon-x.png" 
                        alt="Icon X"
                        className="max-w-[30px] mx-auto flex flex-col items-center"
                    />
                </Link>
                <Link to="https://www.tiktok.com/@tenexagroupe" target="_blank" rel="noopener noreferrer">
                    <img
                        src="/assets/img/icon-tiktok.png"
                        alt="Icon Tiktok"
                        className="max-w-[30px] mx-auto flex flex-col items-center"
                    />
                </Link>
                <Link to="https://www.instagram.com/tenexagroupe/">
                    <img
                        src="/assets/img/icon-instagram.png"
                        alt="Icon Instagram"
                        className="max-w-[30px] mx-auto flex flex-col items-center"
                    />
                </Link>
                <Link to="https://www.facebook.com/TenexaGroupe/">
                    <img
                        src="/assets/img/icon-facebook.png"
                        alt="Icon Facebook"
                        className="max-w-[30px] mx-auto flex flex-col items-center"
                    />
                </Link>
                <Link to="https://www.linkedin.com/company/tenexa/posts/?feedView=all">
                    <img
                        src="/assets/img/icon-linkedin.png"
                        alt="Icon Linkedin"
                        className="max-w-[30px] mx-auto flex flex-col items-center"
                    />
                </Link>
            </div>
        </nav>
    );
};

export default FooterSmall;