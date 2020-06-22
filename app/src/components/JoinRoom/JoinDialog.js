import React, { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import { withStyles } from '@material-ui/core/styles';
import { withRoomContext } from '../../RoomContext';
import classnames from 'classnames';
import isElectron from 'is-electron';
import * as settingsActions from '../../actions/settingsActions';
import PropTypes from 'prop-types';
import { useIntl, FormattedMessage } from 'react-intl';
import Dialog from '@material-ui/core/Dialog';
import DialogContentText from '@material-ui/core/DialogContentText';
import IconButton from '@material-ui/core/IconButton';
import AccountCircle from '@material-ui/icons/AccountCircle';
import Avatar from '@material-ui/core/Avatar';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import Tooltip from '@material-ui/core/Tooltip';
import CookieConsent from 'react-cookie-consent';
import MuiDialogTitle from '@material-ui/core/DialogTitle';
import MuiDialogContent from '@material-ui/core/DialogContent';
import MuiDialogActions from '@material-ui/core/DialogActions';
import Grid from '@material-ui/core/Grid/Grid';
import CreateRoom from '../Home/CreateRoom';
import NuupImage from '../General/NuupImage';
import NuupTitle from '../General/NuupTitle';
import TextField from '@material-ui/core/TextField';
import InputRoom from '../Home/Input';
import Divider from '@material-ui/core/Divider';
import Loading from '../General/Loading';

const styles = (theme) =>
	({
		dialogPaper :
		{
			width                          : '30vw',
			padding                        : theme.spacing(2),
			[theme.breakpoints.down('lg')] :
			{
				width : '40vw'
			},
			[theme.breakpoints.down('md')] :
			{
				width : '50vw'
			},
			[theme.breakpoints.down('sm')] :
			{
				width : '70vw'
			},
			[theme.breakpoints.down('xs')] :
			{
				width : '90vw'
			}
		},
		logo :
		{
			display       : 'block',
			paddingBottom : '1vh'
		},
		loginButton :
		{
			position : 'absolute',
			right    : theme.spacing(2),
			top      : theme.spacing(2),
			padding  : 0
		},
		largeIcon :
		{
			fontSize : '2em'
		},
		largeAvatar :
		{
			width  : 50,
			height : 50
		},
		green :
		{
			color : 'rgba(0, 153, 0, 1)'
		},
		red :
		{
			color : 'rgba(153, 0, 0, 1)'
		}
	});

const DialogContent = withStyles((theme) => ({
	root :
	{
		padding : theme.spacing(2)
	}
}))(MuiDialogContent);

const DialogActions = withStyles((theme) => ({
	root :
	{
		margin  : 0,
		padding : theme.spacing(1)
	}
}))(MuiDialogActions);

const JoinDialog = ({
	roomClient,
	room,
	displayName,
	classes,
	roomId
}) =>
{
	const intl = useIntl();

	setTimeout(() =>
	{
		roomClient.join({ roomId, joinVideo: false });
	}, 500);

	return (
		<Grid container direction='row' spacing={4} justify='flex-start' alignItems='flex-start'>
			<Grid container item md={5}>
				<NuupTitle/>
				<DialogContentText style={{ 'padding-left': '10px', width: '100%' }} fullWidth>
					<FormattedMessage
						id='room.roomReady'
						defaultMessage={
							'The room is ready'
						}
					/> |
					<small style={{ 'color': 'green' }}>
						<FormattedMessage
							id='room.joining'
							defaultMessage={
								' Joining...'
							}
						/>
					</small>
					<Loading/>

				</DialogContentText>
				<DialogContent>
					<Grid container>
						<Grid container md={12} spacing={1} alignItems='flex-end'>
							<TextField
								id='displayname'
								label={intl.formatMessage({
									id             : 'label.yourName',
									defaultMessage : 'Your name'
								})}
								value={displayName}
								variant='outlined'
								margin='normal'
								disabled
								fullWidth
							/>
						</Grid>

						<Grid container md={12} spacing={1} alignItems='flex-end' style={{ 'padding-top': '30px' }}>
							<InputRoom
								roomId={roomId}
								disabled
								value={roomId}
								onClick={() =>
								{
									roomClient.join({ roomId, joinVideo: false });
								}}
								button={false}
							/>
						</Grid>
					</Grid>
				</DialogContent>
				{ room.inLobby ?
					<DialogContent>
						<DialogContentText
							className={classes.green}
							gutterBottom
							variant='h6'
							style={{ fontWeight: '600' }}
							align='center'
						>
							<FormattedMessage
								id='room.prepareRoom'
								defaultMessage='Prepare Room'
							/>
						</DialogContentText>
						{ room.signInRequired ?
							<DialogContentText
								gutterBottom
								variant='h5'
								style={{ fontWeight: '600' }}
							>
								<FormattedMessage
									id='room.emptyRequireLogin'
									defaultMessage={
										`The room is empty! You can Log In to start 
										the meeting or wait until the host joins`
									}
								/>
							</DialogContentText>
							:
							<DialogContentText
								gutterBottom
								variant='h5'
								style={{ fontWeight: '600' }}
							>
								<FormattedMessage
									id='room.locketWait'
									defaultMessage='The room is Private - hang on until somebody lets you in ...'
								/>
							</DialogContentText>
						}
					</DialogContent> : ''
				}
				<DialogActions>
					<Button
						onClick={() =>
						{
							window.location.href = '/';
						}}
						variant='contained'
						color='secondary'
						fullWidth
					>
						<FormattedMessage
							id='room.returnToHome'
							defaultMessage='Return to the Home'
						/>
					</Button>
				</DialogActions>
			</Grid>
			<Grid container item md={7} style={{ 'padding-top': '60px' }}>
				<NuupImage/>
			</Grid>
		</Grid>
	);
};

JoinDialog.propTypes =
{
	roomClient            : PropTypes.any.isRequired,
	room                  : PropTypes.object.isRequired,
	roomId                : PropTypes.string.isRequired,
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
)(withStyles(styles)(JoinDialog)));