import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@meccs-ui/core';
import { Link } from 'react-router-dom';

const Home = () => {
  const sections = [
    { path: '/forms', label: 'Forms', description: 'Input, textarea, select, checkboxes, radios, switches' },
    { path: '/navigation', label: 'Navigation', description: 'Breadcrumb, menu, tabs, pagination, sidebar' },
    { path: '/overlays', label: 'Overlays', description: 'Dialogs, sheets, tooltips, popovers, modals' },
    { path: '/data-display', label: 'Data Display', description: 'Tables, cards, badges, charts, carousels' },
    { path: '/feedback', label: 'Feedback', description: 'Toasts, alerts, progress indicators' },
    { path: '/utility', label: 'Utility', description: 'Aspect ratio, resizable panels, separators' },
    { path: '/hooks', label: 'Hooks', description: 'Custom React hooks' },
    { path: '/theme', label: 'Theme', description: 'Theme customization and variables' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">MECCS UI Test App</h1>
        <p className="text-muted-foreground text-lg">
          Comprehensive test suite for the MECCS UI library
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sections.map((section) => (
          <Link key={section.path} to={section.path}>
            <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle>{section.label}</CardTitle>
                <CardDescription>{section.description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>About This Test App</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>
            This test app is designed to comprehensively test all features of the MECCS UI library.
            It imports directly from <code className="bg-muted px-1 rounded">@meccs-ui/core</code> with no color
            overrides.
          </p>
          <p>
            The app uses the OpenAI-inspired theme colors that have been integrated into the library's default CSS.
          </p>
          <p>
            Navigate to different sections using the sidebar to test various components and features.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Home;

