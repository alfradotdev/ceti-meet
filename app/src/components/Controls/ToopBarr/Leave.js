import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Button from '@material-ui/core/Button';
import { FormattedMessage, useIntl } from 'react-intl';
import Leave from '@material-ui/icons/CallEnd';
import IconButton from "@material-ui/core/IconButton";
import LockIcon from "@material-ui/icons/Lock";
import LockOpenIcon from "@material-ui/icons/LockOpen";
import Tooltip from "@material-ui/core/Tooltip";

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

	return (
		<Tooltip title={options.lockTooltip}>
			<span>
				<Leave
					aria-label={intl.formatMessage({
						id             : 'label.leave',
						defaultMessage : 'Leave'
					})}
					variant='contained'
					color='secondary'
					onClick={options.onClick}
				>
					<FormattedMessage
						id='label.leave'
						defaultMessage='Leave'
					/>
				</Leave>
			</span>
		</Tooltip>
	);
}