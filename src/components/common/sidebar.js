import React from 'react';

const Sidebar = ({ modules, activeModule, onModuleChange, userRole }) => {
  return (
    <aside className="sidebar">
      <nav>
        <ul className="sidebar-modules">
          {modules.map(module => (
            <li
              key={module.id}
              className={`sidebar-module ${activeModule === module.id ? 'active' : ''}`}
              onClick={() => onModuleChange(module.id)}
            >
              <span className="module-icon">{module.icon}</span>
              {module.name}
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;