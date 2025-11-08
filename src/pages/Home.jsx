import Hero from "./Home/Hero"
import Industries from "./Home/Industries"
import ContactCTA from "./Home/ContactCTA"
import Pioneers from "./Home/Pioneers"
import CompanyCard from "./Home/CompanyCard"
export default function Home(){
    return(
        <div>
            <Hero/>
            <Pioneers/>
            <CompanyCard/>
            <Industries/>
            <ContactCTA/>
        </div>
    )
}