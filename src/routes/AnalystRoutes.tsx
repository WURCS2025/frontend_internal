
import { Routes, Route } from "react-router-dom";
import UserUpload from "../components/user/UserUpload";
import { UserProfile } from "../components/user/UserProfile";
import HelpComponent from "../components/common/HelpComponent";
import AnalystLogin from "../components/analyst/AnalystLogin";
import AnalystUploadStatus from "../components/analyst/AnalystUploadStatus";
import AnalystLayout from "../layouts/AnalystLayout";
import Phase2Report from "../components/analyst/Phase2Report";
import Phase3Publication from "../components/analyst/Phase3Publication";
import AnalystProtectedRoute from "../components/analyst/AnalystProtectedRoute";

const UserRoutes = () => {
  return (
    
    <AnalystLayout>
      <Routes>
        
        <Route path="/login" element={<AnalystLogin />} />
        <Route element={<AnalystProtectedRoute/>}> 
          <Route path="/status" element={<AnalystUploadStatus />} />
          <Route path="/upload" element={<UserUpload />} />
          <Route path="/phase2" element={<Phase2Report />} />
          <Route path="/phase3" element={<Phase3Publication />} />
        </Route>
        <Route path="*" element={<AnalystLogin />} />
        
        <Route path='/help' element={<HelpComponent />} />
      </Routes>
    </AnalystLayout>
  );
};

export default UserRoutes;
