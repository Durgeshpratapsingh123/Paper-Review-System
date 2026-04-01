import React, { useState } from "react";
import UploadPage from "./pages/UploadPage";
import ReviewPage from "./pages/ReviewPage";
import "./App.css";

function App() {
  const [reviewData, setReviewData] = useState(null);
  const [loading, setLoading] = useState(false);

  return (
    <div className="app">
      {!reviewData ? (
        <UploadPage
          onReviewComplete={setReviewData}
          loading={loading}
          setLoading={setLoading}
        />
      ) : (
        <ReviewPage
          data={reviewData}
          onReset={() => setReviewData(null)}
        />
      )}
    </div>
  );
}

export default App;
