import React, { useState, useEffect } from 'react';
import '../../styles/forms.css';

const Rating = () => {
  const [ratings, setRatings] = useState([]);
  const [selectedLecture, setSelectedLecture] = useState('');
  const [ratingData, setRatingData] = useState({
    understanding: 0,
    preparation: 0,
    communication: 0,
    materials: 0,
    overall: 0,
    comments: ''
  });

  useEffect(() => {
    // Mock lectures for rating
    const mockLectures = [
      { id: 1, courseCode: 'DIWA2110', topic: 'React Components', date: '2024-03-15', lecturer: 'Dr. Thokoana Tsekiso' },
      { id: 2, courseCode: 'DBSA2110', topic: 'SQL Queries', date: '2024-03-14', lecturer: 'Prof. John Smith' }
    ];
    setRatings(mockLectures);
  }, []);

  const handleRatingChange = (category, value) => {
    setRatingData(prev => ({
      ...prev,
      [category]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!selectedLecture) {
      alert('Please select a lecture to rate.');
      return;
    }

    const selected = ratings.find(r => r.id === parseInt(selectedLecture));
    alert(`Rating submitted for ${selected.courseCode} - ${selected.topic}\nOverall Rating: ${ratingData.overall}/5`);
    
    // Reset form
    setRatingData({
      understanding: 0,
      preparation: 0,
      communication: 0,
      materials: 0,
      overall: 0,
      comments: ''
    });
    setSelectedLecture('');
  };

  const RatingStars = ({ category, value, onChange }) => (
    <div className="mb-3">
      <label className="form-label">
        {category.charAt(0).toUpperCase() + category.slice(1)}: 
        <span className="ms-2 fw-bold text-primary">{value}/5</span>
      </label>
      <div className="d-flex gap-1">
        {[1, 2, 3, 4, 5].map(star => (
          <button
            key={star}
            type="button"
            className={`btn btn-sm ${star <= value ? 'btn-warning' : 'btn-outline-warning'}`}
            onClick={() => onChange(category, star)}
          >
            ⭐
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="rating-container">
      <div className="row">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Rate Your Lectures</h5>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Select Lecture</label>
                  <select
                    className="form-select"
                    value={selectedLecture}
                    onChange={(e) => setSelectedLecture(e.target.value)}
                    required
                  >
                    <option value="">Choose a lecture...</option>
                    {ratings.map(lecture => (
                      <option key={lecture.id} value={lecture.id}>
                        {lecture.courseCode} - {lecture.topic} ({new Date(lecture.date).toLocaleDateString()})
                      </option>
                    ))}
                  </select>
                </div>

                {selectedLecture && (
                  <>
                    <RatingStars 
                      category="understanding" 
                      value={ratingData.understanding}
                      onChange={handleRatingChange}
                    />
                    <RatingStars 
                      category="preparation" 
                      value={ratingData.preparation}
                      onChange={handleRatingChange}
                    />
                    <RatingStars 
                      category="communication" 
                      value={ratingData.communication}
                      onChange={handleRatingChange}
                    />
                    <RatingStars 
                      category="materials" 
                      value={ratingData.materials}
                      onChange={handleRatingChange}
                    />
                    <RatingStars 
                      category="overall" 
                      value={ratingData.overall}
                      onChange={handleRatingChange}
                    />

                    <div className="mb-3">
                      <label className="form-label">Additional Comments</label>
                      <textarea
                        className="form-control"
                        rows="3"
                        value={ratingData.comments}
                        onChange={(e) => setRatingData(prev => ({ ...prev, comments: e.target.value }))}
                        placeholder="Share your feedback about the lecture..."
                      ></textarea>
                    </div>

                    <button type="submit" className="btn btn-primary">
                      Submit Rating
                    </button>
                  </>
                )}
              </form>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card">
            <div className="card-header">
              <h6 className="mb-0">Rating Guidelines</h6>
            </div>
            <div className="card-body">
              <ul className="list-unstyled small">
                <li className="mb-2">⭐ - Poor</li>
                <li className="mb-2">⭐⭐ - Fair</li>
                <li className="mb-2">⭐⭐⭐ - Good</li>
                <li className="mb-2">⭐⭐⭐⭐ - Very Good</li>
                <li className="mb-0">⭐⭐⭐⭐⭐ - Excellent</li>
              </ul>
              <hr />
              <p className="small text-muted mb-0">
                Your ratings help improve the quality of teaching and learning experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rating;