import type { Preview } from '@storybook/react-vite';
import '../src/index.css';

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Design token theme',
      toolbar: {
        title: 'Theme',
        icon: 'contrast',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'light',
  },
  decorators: [
    // A wrapper instead of toggling a class on <html>: it mirrors the app, where `.dark` lives on
    // #root only, and it also works on Docs pages, where several stories render side by side.
    (Story, context) => (
      <div className={`${context.globals.theme === 'dark' ? 'dark' : ''} bg-canvas text-fg font-sans p-6`}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: 'fullscreen',
  },
};

export default preview;
