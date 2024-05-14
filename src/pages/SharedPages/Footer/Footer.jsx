
import { FaFacebookSquare, FaLinkedin } from 'react-icons/fa';
import logo from '../../../../src/assets/logo/logo.png'

const Footer = () => {
    return (
        <div className='bg-neutral-300'>
            <footer className="p-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-between items-center gap-4">
                <nav className='flex justify-around items-center text-center flex-col gap-2'>
                        <h6 className="font-bold">Services</h6>
                        <div className='grid grid-cols-1'>
                            <a className="link link-hover">Branding</a>
                            <a className="link link-hover">Design</a>
                            <a className="link link-hover">Marketing</a>
                            <a className="link link-hover">Advertisement</a>
                        </div>
                    </nav>
                <nav className='flex justify-around items-center text-center flex-col gap-2'>
                        <h6 className="font-bold">Company</h6>
                        <div className='grid grid-cols-1'>
                            <a className="link link-hover">About us</a>
                            <a className="link link-hover">Contact</a>
                            <a className="link link-hover">Jobs</a>
                            <a className="link link-hover">Press kit</a>
                        </div>
                    </nav>
                <nav className='flex justify-around items-center text-center flex-col gap-2'>
                        <h6 className="font-bold">Legal</h6>
                        <div className='grid grid-cols-1'>
                            <a className="link link-hover">Terms of use</a>
                            <a className="link link-hover">Privacy policy</a>
                            <a className="link link-hover">Cookie policy</a>
                            <a className="link link-hover">Cookie policy</a>
                        </div>
                    </nav>
            </footer>
            <footer>
                <div className="footer px-10 py-4 border-t text-base-content border-base-300">
                    <aside className="items-center grid-flow-col">
                        <img src={logo} alt="" />
                        <p>Home Masters Service Ltd. <br />Providing reliable services since 2024</p>
                    </aside>
                    <nav className="md:place-self-center md:justify-self-end">
                        <div className="grid grid-flow-col gap-4">
                            <a target='_blank' className='text-3xl' href="https://www.facebook.com/profile.php?id=100050693322550&mibextid=ZbWKw"><FaFacebookSquare /></a>
                            <a target='_blank' className='text-3xl' href="https://l.facebook.com/l.php?u=https%3A%2F%2Fwww.linkedin.com%2Fin%2Frehanali21%3Futm_source%3Dshare%26utm_campaign%3Dshare_via%26utm_content%3Dprofile%26utm_medium%3Dandroid_app%26fbclid%3DIwZXh0bgNhZW0CMTAAAR0YJMSd4l0e4X_mUVgfJ2Kw8Mge7eaLjRnni5pZFcSNIIGFSBIIn1G2NFQ_aem_AdVRZUPIiJoOaRstvhHwuKA8i3i_DIf5a5xBcHqndLR-8-bU-EU7sOeIZ4_v4e8PqIPiP8IpYDCMSRa2BzloL0jO&h=AT38ghlnGJaIJAQGhD99-QTJnV7dLY6vHqMEYmlGZ1qUre-0o8SQFLUWig1WSWzeJ2P0xKnArMzgaqe_fh4kkxlIoeRMJ5xE7wDJxrH01YzfkwBhnLLsfDVH1HCKf4bm6dREAg"><FaLinkedin /></a>
                        </div>
                    </nav>
                </div>
            </footer>
            <div className="footer footer-center p-4 bg-neutral-300 text-base-content">
                <aside>
                    <p>Copyright © 2024 - All right reserved by Home Masters Service Ltd.</p>
                </aside>
            </div>
        </div>
    );
};

export default Footer;