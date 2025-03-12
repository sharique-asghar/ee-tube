import Navbar from "../Navbar/Navbar";
import "./Layout.scss";

function Layout(props) {
  return (
    <div className="layout" data-test-id={props.dataTestId}>
      <Navbar />
      <main className="container">{props.children}</main>
    </div>
  );
}

export default Layout;
