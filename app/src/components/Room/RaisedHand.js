import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import IconButton from '@material-ui/core/IconButton';
import { FormattedMessage, useIntl } from 'react-intl';
import Tooltip from '@material-ui/core/Tooltip';
import classnames from "classnames";
import PanIcon from "@material-ui/icons/PanTool";

export default function RaisedHand(options)
{
	const intl = useIntl();

	const classes = options.classes;
	const roomClient = options.roomClient;
	const me = options.me;

	return (
		<Tooltip
			title={intl.formatMessage({
				id             : 'tooltip.raisedHand',
				defaultMessage : 'Raise hand'
			})}
			placement='bottom'
		>
			<IconButton
				aria-label={intl.formatMessage({
					id             : 'tooltip.raisedHand',
					defaultMessage : 'Raise hand'
				})}
				className={
					classnames(me.raisedHand ? classes.green : null, classes.buttons)
				}
				disabled={me.raisedHandInProgress}
				color='primary'
				onClick={(e) =>
				{
					e.stopPropagation();

					roomClient.setRaisedHand(!me.raisedHand);
				}}
			>
				<PanIcon />
			</IconButton>
		</Tooltip>
	);
}