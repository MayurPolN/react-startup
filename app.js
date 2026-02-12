const header = React.createElement('div', { id: 'parent' },

    [React.createElement('div', { id: 'child1' },
        [React.createElement('h1', { id: 'header' }, 'Hello from React!'),
        React.createElement('h2', { id: 'header' }, 'Hello from React!')
        ]),
      
        React.createElement('div', { id: 'child2' },
        [React.createElement('h1', { id: 'header' }, 'Hello from React!'),
        React.createElement('h2', { id: 'header' }, 'Hello from React!')
        ])
    ])

const getRoot = ReactDOM.createRoot(document.getElementById('root'))
getRoot.render(header)
