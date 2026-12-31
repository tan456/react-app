import Navbar from './Navbar.jsx';
import Page_content from './PageSection/Page_content.jsx';

export default function About() {
    return (
        <div className='min-h-screen w-full flex flex-col'>
            <Navbar/>
            <Page_content/>
        </div>
    );
}