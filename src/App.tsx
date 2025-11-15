import { Routes, Route, Navigate } from "react-router";
import List from "./Pages/List";
import FullDetail from "./Pages/FullDetail";
import { useEffect } from "react";
import { useTheme } from "./context/ThemeChange";
const App = () => {
  const { themeMode } = useTheme();

  useEffect(() => {
    const html = document.querySelector("html");
    if (!html) return;

    html.classList.remove("light", "dark");
    html.classList.add(themeMode);
  }, [themeMode]);
  return (
    <>
      <Routes>
        <Route path="/" element={<List />} />
        <Route path="/*" element={<Navigate to="/" />} />
        <Route path="/detail/:ticketid" element={<FullDetail />} />
      </Routes>
    </>
  );
};

export default App;
export type TypeOfData = {
  id: string;
  title: string;
  desc: string;
  status: string;
  priority: string;
  date: string;
  time: string;
  comment: { name: string; text: string }[];
};





// dummy data
// [{"id":"n1a2b3c4","status":"Open","date":"9/22/2025","time":"04:05:12","title":"Fix login bug","priority":"High","desc":"Users unable to log in on mobile app","comment":[{"name":"Alice","text":"Check backend API"}]},{"id":"d5e6f7g8","status":"In Progress","date":"9/22/2025","time":"04:15:33","title":"UI color update","priority":"Medium","desc":"Update primary theme colors","comment":[{"name":"Bob","text":"Need design confirmation"}]},{"id":"h9i0j1k2","status":"Resolved","date":"9/22/2025","time":"05:20:45","title":"Payment gateway error","priority":"Medium","desc":"Resolved issue with failed payments","comment":[{"name":"Charlie","text":"Tested and verified"}]},{"id":"l3m4n5o6","status":"Open","date":"9/22/2025","time":"06:10:27","title":"Add forgot password","priority":"High","desc":"Implement password recovery","comment":[{"name":"David","text":"Backend API needed"}]},{"id":"p7q8r9s0","status":"In Progress","date":"9/22/2025","time":"07:25:14","title":"Optimize images","priority":"Low","desc":"Compress product images","comment":[{"name":"Eve","text":"Using new CDN"}]},{"id":"t1u2v3w4","status":"Resolved","date":"9/22/2025","time":"08:45:19","title":"Search filter bug","priority":"Medium","desc":"Search filters not applying correctly","comment":[{"name":"Frank","text":"Patched in latest build"}]},{"id":"x5y6z7a8","status":"Open","date":"9/22/2025","time":"09:50:59","title":"Push notification setup","priority":"High","desc":"Enable push notifications","comment":[{"name":"Grace","text":"Need FCM keys"}]},{"id":"b9c0d1e2","status":"In Progress","date":"9/22/2025","time":"10:10:22","title":"Update docs","priority":"Low","desc":"Write new developer documentation","comment":[{"name":"Henry","text":"Draft started"}]},{"id":"f3g4h5i6","status":"Resolved","date":"9/22/2025","time":"11:30:41","title":"Fix 404 error page","priority":"Medium","desc":"Added custom error page","comment":[{"name":"Ivy","text":"Looks good now"}]},{"id":"j7k8l9m0","status":"Open","date":"9/22/2025","time":"12:45:35","title":"Dark mode feature","priority":"Medium","desc":"Add dark mode toggle","comment":[{"name":"Jack","text":"UI designs ready"}]},{"id":"n1o2p3q4","status":"In Progress","date":"9/22/2025","time":"13:20:10","title":"API version upgrade","priority":"High","desc":"Migrate to v2 API endpoints","comment":[{"name":"Karen","text":"Testing migration"}]},{"id":"r5s6t7u8","status":"Resolved","date":"9/22/2025","time":"14:05:44","title":"Broken image links","priority":"Low","desc":"Fixed missing product images","comment":[{"name":"Leo","text":"Patched"}]},{"id":"v9w0x1y2","status":"Open","date":"9/22/2025","time":"15:25:11","title":"User profile update","priority":"High","desc":"Allow profile picture upload","comment":[{"name":"Mia","text":"Working on backend"}]},{"id":"z3a4b5c6","status":"In Progress","date":"9/22/2025","time":"16:40:55","title":"Email template design","priority":"Medium","desc":"Redesign email templates","comment":[{"name":"Noah","text":"HTML ready"}]},{"id":"d7e8f9g0","status":"Resolved","date":"9/22/2025","time":"17:15:27","title":"Form validation bug","priority":"High","desc":"Fixed client-side validation issue","comment":[{"name":"Olivia","text":"Confirmed"}]}]