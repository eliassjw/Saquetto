import { useIonRouter } from "@ionic/react"
import { Link } from "react-router-dom"

const MyRouter = ({children, link}: any) => {
    const navigation = useIonRouter()
    return <Link to={link}>{children}</Link>
}

export default MyRouter