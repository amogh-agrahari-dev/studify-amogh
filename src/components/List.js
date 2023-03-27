import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Profile from './Profile';
import Tasks from './Tasks';
import Documents from './Documents';

function TabPanel(props)
{
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
            hidden={ value !== index }
            id={ `full-width-tabpanel-${ index }` }
            aria-labelledby={ `full-width-tab-${ index }` }
            { ...other }
        >
            { value === index && (
                <Box sx={ { p: 3 } }>
                    <Typography>{ children }</Typography>
                </Box>
            ) }
        </div>
    );
}
function a11yProps(index)
{
    return {
        id: `full-width-tab-${ index }`,
        'aria-controls': `full-width-tabpanel-${ index }`,
    };
}
export default function ScrollableTabsButtonForce()
{
    const [value, setValue] = React.useState(0);

    const handleChange = (event, newValue) =>
    {
        setValue(newValue);
    };

    return (
        <div className='bg-white'>

            <Box sx={ { bgcolor: 'background.paper' } } className="max-w-6xl mx-auto justify-center ">
                <Tabs
                    value={ value }
                    onChange={ handleChange }
                    variant="scrollable"
                    scrollButtons
                    allowScrollButtonsMobile
                    aria-label="scrollable force tabs example"
                    className='max-w-6xl mx-auto text-black'
                >
                    <Tab sx={ { color: "black", fontSize: { lg: 20, md: 20, xs: 12, sm: 12 } } } className="font-bold text-black" label="Dashboard" { ...a11yProps(0) } />
                    <Tab sx={ { color: "black", fontSize: { lg: 20, md: 20, xs: 12, sm: 12 } } } label="Your Tasks" { ...a11yProps(1) } />
                    <Tab sx={ { color: "black", fontSize: { lg: 20, md: 20, xs: 12, sm: 12 } } } label="Your Documents" { ...a11yProps(2) } />
                    <Tab sx={ { color: "black", fontSize: { lg: 20, md: 20, xs: 12, sm: 12 } } } label="Calender" { ...a11yProps(3) } />
                    <Tab sx={ { color: "black", fontSize: { lg: 20, md: 20, xs: 12, sm: 12 } } } label="Your Books" { ...a11yProps(4) } />
                    <Tab sx={ { color: "black", fontSize: { lg: 20, md: 20, xs: 12, sm: 12 } } } label="Your Profile" { ...a11yProps(5) } />
                    <Tab sx={ { color: "black", fontSize: { lg: 20, md: 20, xs: 12, sm: 12 } } } label="Taks Succes Growth Rate" { ...a11yProps(6) } />
                </Tabs>
                <TabPanel value={ value } index={ 0 } >
                    <div>
                        <h1 className="text-2xl">Dashboard</h1>
                    </div>
                </TabPanel>
                <TabPanel value={ value } index={ 1 } >
                    <Tasks />
                </TabPanel>
                <TabPanel value={ value } index={ 2 } >
                    <Documents />
                </TabPanel>
                <TabPanel value={ value } index={ 5 } >
                    <Profile />
                </TabPanel>
            </Box>
        </div>
    );
}