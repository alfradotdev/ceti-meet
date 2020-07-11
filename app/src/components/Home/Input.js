import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Paper from '@material-ui/core/Paper';
import InputBase from '@material-ui/core/InputBase';
import Divider from '@material-ui/core/Divider';
import IconButton from '@material-ui/core/IconButton';
import Button from '@material-ui/core/Button';
import { Link } from 'react-router-dom';
import MeetingRoomIcon from '@material-ui/icons/MeetingRoom';
import { useIntl } from 'react-intl';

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

	const intl = useIntl();

	const roomName = intl.formatMessage({
		id             : 'label.roomName',
		defaultMessage : 'Room Name'
	});

	const handleKeyDown = (e) =>
	{
		const { key } = e;

		switch (key)
		{
			case 'Escape':
			case 'Enter':
			{
				try
				{
					e.preventDefault ? e.preventDefault() : (e.returnValue = false);

					window.location.href = `/${ options.value }`;

				}
				catch (err) {}
				break;
			}
			default:
				break;
		}
	};

	return (
		<Paper component='form' className={classes.root}>
			<IconButton color='primary' className={classes.iconButton} aria-label='directions'>
				<MeetingRoomIcon />
			</IconButton>
			<InputBase
				link={options.Link}
				value={options.value}
				label={options.label}
				onChange={options.onChange}
				onBlur={options.onBlur}
				onKeyDown={handleKeyDown}
				variant='outlined'
				margin='normal'
				placeholder={roomName}
				inputProps={{ 'aria-label': roomName }}
				fullWidth
				disabled={options.disabled}
			/>
			<Divider className={classes.divider} orientation='vertical' />
			{options.button &&
				<Button
					component={Link}
					to={options.roomId}
					variant='contained'
					color='primary'
					className={classes.button}
					onClick={options.onClick}
				>
					{options.buttonText}
				</Button>
			}
		</Paper>
	);
}