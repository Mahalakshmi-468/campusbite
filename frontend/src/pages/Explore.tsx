import { Page } from '../components/Page'
import FoodBrowser from '../components/FoodBrowser'
import { catalogue } from '../data/catalogue'
export const Explore = () => <Page title="Explore food" sub="Search across every dish and restaurant. All items are sample data."><FoodBrowser items={catalogue} /></Page>
export const Menu = () => <Page title="Full menu" sub={`All ${catalogue.length} sample dishes in one place.`}><FoodBrowser items={catalogue} /></Page>
