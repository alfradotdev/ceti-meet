import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Paper from '@material-ui/core/Paper';
import InputBase from '@material-ui/core/InputBase';
import Divider from '@material-ui/core/Divider';
import IconButton from '@material-ui/core/IconButton';
import Button from '@material-ui/core/Button';
import { FormattedMessage } from 'react-intl';
import { Link } from 'react-router-dom';
import MeetingRoomIcon from '@material-ui/icons/MeetingRoom';

const useStyles = makeStyles((theme) => ({
	root : {
		padding    : '2px 4px',
		display    : 'flex',
		alignItems : 'center',
		width      : '100%'
	},
	input : {
		marginLeft : theme.spacing(1),
		flex       : 1
	},
	iconButton : {
		padding : 10
	},
	divider : {
		height : 28,
		margin : 4
	},
	button : {
		width : '200px'
	}
}));

export default function Input(options)
{
	const classes = useStyles();

	return (
		<Paper component='form' className={classes.root}>
			<IconButton color='primary' className={classes.iconButton} aria-label='directions'>
				<MeetingRoomIcon />
			</IconButton>
			<InputBase
				value={options.value}
				label={options.label}
				onChange={options.onChange}
				onBlur={options.onBlur}
				onKeyDown={options.onKeyDown}
				variant='outlined'
				margin='normal'
				placeholder='Room Name'
				inputProps={{ 'aria-label': 'Room Name' }}
				fullWidth
				disabled={options.disabled}
			/>
			<Divider className={classes.divider} orientation='vertical' />
			{options.button &&
				<Button
					component={Link}
					to={options.roomId}
					variant='contained'
					color='secondary'
					className={classes.button}
					onClick={options.onClick}
				>
					<FormattedMessage
						id='label.chooseRoomButton'
						defaultMessage='Continue'
					/>
				</Button>
			}
		</Paper>
	);
}