import React, { useState } from 'react';
import { connect } from 'react-redux';
import { withStyles } from '@material-ui/core/styles';
import { withRoomContext } from '../../RoomContext';
import * as settingsActions from '../../actions/settingsActions';
import PropTypes from 'prop-types';
import { useIntl, FormattedMessage } from 'react-intl';
import DialogContentText from '@material-ui/core/DialogContentText';
import TextField from '@material-ui/core/TextField';
import MuiDialogContent from '@material-ui/core/DialogContent';

import InputRoom from './Input';
import { Link } from 'react-router-dom';
import randomString from 'random-string';
import Grid from '@material-ui/core/Grid';
import NuupTitle from '../General/NuupTitle';

const styles = (theme) =>
	({
		root : {
			position           : 'fixed',
			display            : 'flex',
			width              : '100%',
			height             : '100%',
			backgroundPosition : 'center',
			backgroundSize     : 'cover',
			backgroundRepeat   : 'no-repeat'
		},
		dialogTitle : {
		},
		dialogPaper : {
			width                          : '30vw',
			padding                        : theme.spacing(2),
			[theme.breakpoints.down('lg')] : {
				width : '40vw'
			},
			[theme.breakpoints.down('md')] : {
				width : '50vw'
			},
			[theme.breakpoints.down('sm')] : {
				width : '70vw'
			},
			[theme.breakpoints.down('xs')] : {
				width : '90vw'
			}
		},
		logo : {
			display       : 'block',
			paddingBottom : '1vh'
		},
		loginButton : {
			position : 'absolute',
			right    : theme.spacing(2),
			top      : theme.spacing(2),
			padding  : 0
		},
		largeIcon : {
			fontSize : '2em'
		},
		largeAvatar : {
			width  : 50,
			height : 50
		},
		green : {
			color : 'rgba(0, 153, 0, 1)'
		}
	});

const DialogContent = withStyles((theme) => ({
	root :
	{
		padding : theme.spacing(2)
	}
}))(MuiDialogContent);

const CreateRoom = ({
	roomClient,
	room,
	displayName,
	displayNameInProgress,
	changeDisplayName
}) =>
{
	const intl = useIntl();

	const handleKeyDown = (event) =>
	{
		const { key } = event;

		switch (key)
		{
			case 'Enter':
			case 'Escape':
			{
				if (displayName === '')
					changeDisplayName('Guest');
				if (room.inLobby)
					roomClient.changeDisplayName(displayName);
				break;
			}
			default:
				break;
		}
	};

	const [ roomId, setRoomId ] =
		useState(randomString({ length: 8 }).toLowerCase());

	const name = '';

	return (
		<div>
			<NuupTitle/>
			<DialogContent>
				<Grid container>
					<Grid container md={12} spacing={1} alignItems='flex-end' style={{ 'display': 'none' }}>
						<DialogContentText gutterBottom>
							<FormattedMessage
								id='room.setYourName'
								defaultMessage={
									'Set your name for participation'
								}
							/>
						</DialogContentText>
						<TextField
							id='displayname'
							label={intl.formatMessage({
								id             : 'label.yourName',
								defaultMessage : 'Your name'
							})}
							value={displayName}
							variant='outlined'
							margin='normal'
							disabled={displayNameInProgress}
							onChange={(event) =>
							{
								const { value } = event.target;

								changeDisplayName(value);
							}}
							onKeyDown={handleKeyDown}
							onBlur={() =>
							{
								if (displayName === '')
									changeDisplayName('Guest');
								if (room.inLobby)
									roomClient.changeDisplayName(displayName);
							}}
							fullWidth
						/>
					</Grid>

					<Grid container md={12} spacing={1} alignItems='flex-end' style={{ 'padding-top': '30px' }}>
						<DialogContentText gutterBottom>
							<FormattedMessage
								id='room.chooseRoom'
								defaultMessage='Enter the meeting code'
							/>
						</DialogContentText>
						<InputRoom
							link={Link}
							roomId={roomId}
							onChange={(event) =>
							{
								const { value } = event.target;

								setRoomId(value.toLowerCase(), name);
							}}
							value={roomId}
							label={intl.formatMessage({
								id             : 'label.roomName',
								defaultMessage : 'Room name'
							})}
							button
							buttonText={
								<FormattedMessage
									id='label.chooseRoomButton'
									defaultMessage='Continue'
								/>
							}
						/>
					</Grid>
				</Grid>
			</DialogContent>
		</div>
	);
};

CreateRoom.propTypes =
{
	roomClient            : PropTypes.any.isRequired,
	room                  : PropTypes.object.isRequired,
	displayName           : PropTypes.string.isRequired,
	displayNameInProgress : PropTypes.bool.isRequired,
	loginEnabled          : PropTypes.bool.isRequired,
	loggedIn              : PropTypes.bool.isRequired,
	myPicture             : PropTypes.string,
	changeDisplayName     : PropTypes.func.isRequired,
	classes               : PropTypes.object.isRequired
};

const mapStateToProps = (state) =>
{
	return {
		room                  : state.room,
		displayName           : state.settings.displayName,
		displayNameInProgress : state.me.displayNameInProgress,
		loginEnabled          : state.me.loginEnabled,
		loggedIn              : state.me.loggedIn,
		myPicture             : state.me.picture
	};
};

const mapDispatchToProps = (dispatch) =>
{
	return {
		changeDisplayName : (displayName) =>
		{
			dispatch(settingsActions.setDisplayName(displayName));
		}
	};
};

export default withRoomContext(connect(
	mapStateToProps,
	mapDispatchToProps,
	null,
	{
		areStatesEqual : (next, prev) =>
		{
			return (
				prev.room.inLobby === next.room.inLobby &&
				prev.room.signInRequired === next.room.signInRequired &&
				prev.room.overRoomLimit === next.room.overRoomLimit &&
				prev.settings.displayName === next.settings.displayName &&
				prev.me.displayNameInProgress === next.me.displayNameInProgress &&
				prev.me.loginEnabled === next.me.loginEnabled &&
				prev.me.loggedIn === next.me.loggedIn &&
				prev.me.picture === next.me.picture
			);
		}
	}
)(withStyles(styles)(CreateRoom)));