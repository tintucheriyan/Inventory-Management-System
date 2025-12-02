import { Link,Outlet } from "react-router-dom";
function Dashboard(){
    return(
       <>
       <h1>Welcome to Dashboard</h1>
       <nav>
        <Link to="master">MASTER</Link> |{" "}
        <Link to="goodsIn">GOODS IN</Link> |{" "}
        <Link to="goodsout">GOODS OUT</Link> |{" "}
        <Link to="stock">STOCK LIST</Link> |{" "}
       </nav>
       <hr/>
       <Outlet />
       </>
    )
}
export default Dashboard;