import { useState } from 'react';
import "./UserForm.css";

function UserForm() {
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    groupCode: '',
    email: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  return (
    <div className="form-wrapper">
      <div className="form">

        <h2>Форма користувача</h2>

        <form>

          <div className="field">
            <label>Ім'я:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label>Прізвище:</label>
            <input
              type="text"
              name="surname"
              value={formData.surname}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label>Код групи:</label>
            <input
              type="text"
              name="groupCode"
              value={formData.groupCode}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

        </form>

        <div className="output">
          <h3>Введені дані:</h3>
          <ul>
            <li>Ім'я: {formData.name}</li>
            <li>Прізвище: {formData.surname}</li>
            <li>Код групи: {formData.groupCode}</li>
            <li>Email: {formData.email}</li>
          </ul>
        </div>

      </div>
    </div>
  );
}

export default UserForm;