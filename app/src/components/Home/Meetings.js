import React from 'react';
import PropTypes from 'prop-types';
import { makeStyles } from '@material-ui/core/styles';
import AppBar from '@material-ui/core/AppBar';
import Tabs from '@material-ui/core/Tabs';
import Tab from '@material-ui/core/Tab';
import Typography from '@material-ui/core/Typography';
import Box from '@material-ui/core/Box';
import SavedMeetings from './SavedMeetings';
import RecentMeetings from './RecentMeetings';
import { FormattedMessage } from 'react-intl';

function TabPanel(props)
{
	const { children, value, index, ...other } = props;

	return (
		<div
			role='tabpanel'
			hidden={value !== index}
			id={`scrollable-prevent-tabpanel-${index}`}
			aria-labelledby={`scrollable-prevent-tab-${index}`}
			{...other}
		>
			{value === index && (
				<Box p={3}>
					<Typography>{children}</Typography>
				</Box>
			)}
		</div>
	);
}

TabPanel.propTypes = {
	children : PropTypes.node,
	index    : PropTypes.any.isRequired,
	value    : PropTypes.any.isRequired
};

function a11yProps(index)
{
	return {
		id              : `scrollable-prevent-tab-${index}`,
		'aria-controls' : `scrollable-prevent-tabpanel-${index}`
	};
}

const useStyles = makeStyles((theme) => ({
	root : {
		flexGrow        : 1,
		width           : '100%',
		backgroundColor : theme.palette.background.paper
	},
	tab : {
		border : '2px solid #D3D3D3'
	},
	margin : {
		margin : theme.spacing(1)
	}
}));

export default function Meetings(options)
{
	const classes = useStyles();
	const [ value, setValue ] = React.useState(0);

	const handleChange = (event, newValue) =>
	{
		setValue(newValue);
	};

	return (
		<div className={classes.root}>
			<AppBar position='static'>
				<Tabs
					value={value}
					onChange={handleChange}
					variant='fullWidth'
					scrollButtons='off'
					aria-label='scrollable prevent tabs example'
				>
					<Tab label={
						<FormattedMessage
							id='label.recent'
							defaultMessage='Recent'
						/>
					} aria-label='resent' {...a11yProps(0)}
					/>
					<Tab label={
						<FormattedMessage
							id='label.favorites'
							defaultMessage='Favorites'
						/>
					} aria-label='favorite' {...a11yProps(1)}
					/>
				</Tabs>
			</AppBar>
			<TabPanel
				value={value}
				index={0}
				className={classes.tab}
			>
				<RecentMeetings
					onClick={options.onClick}
				/>
			</TabPanel>
			<TabPanel
				value={value}
				index={1}
				className={classes.tab}
			>
				<SavedMeetings
					onClick={options.onClick}
				/>
			</TabPanel>
		</div>
	);
}
