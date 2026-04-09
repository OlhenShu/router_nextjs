import ProtectedLayout from "../ProtectedLayout";

export default function UsersLayout({ children }) {
    return <ProtectedLayout>{children}</ProtectedLayout>;
}
