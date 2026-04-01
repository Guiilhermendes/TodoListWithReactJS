import { NavLink } from "react-router";
import Container from "../components/container";
import Text from "../components/text";

export default function Footer() {
    return (
        <Container as="footer" className="my-5 md:my-10">
            <nav className="flex items-center justify-center gap-4">
                <NavLink to="/">
                    <Text variant="body-sm-bold" className="text-gray-300">
                        Tasks
                    </Text>
                </NavLink>
                <NavLink to="/components">
                    <Text variant="body-sm-bold" className="text-gray-300">
                        Components
                    </Text>
                </NavLink>
            </nav>
        </Container>
    )
}