const host = typeof window !== 'undefined' ? window.location.hostname : 'localhost';

export const environment = {
     apiUrl: `http://${host}/tsg-news/`,                    //'http://localhost/tsg-news/',
     configUrl: `http://${host}/tsg-news/dev_config.json`,  //'http://localhost/tsg-news/dev_config.json',
     imageDir: 'uploads/',
};