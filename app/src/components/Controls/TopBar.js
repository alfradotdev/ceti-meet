import React, { useState } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import {
	lobbyPeersKeySelector,
	peersLengthSelector,
	raisedHandsSelector,
	makePermissionSelector
} from '../Selectors';
import { permissions } from '../../permissions';
import * as appPropTypes from '../appPropTypes';
import { withRoomContext } from '../../RoomContext';
import { withStyles } from '@material-ui/core/styles';
import * as roomActions from '../../actions/roomActions';
import * as toolareaActions from '../../actions/toolareaActions';
import { useIntl, FormattedMessage } from 'react-intl';
import classnames from 'classnames';
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import MenuItem from '@material-ui/core/MenuItem';
import Menu from '@material-ui/core/Menu';
import Popover from '@material-ui/core/Popover';

import Avatar from '@material-ui/core/Avatar';
import Badge from '@material-ui/core/Badge';
import Paper from '@material-ui/core/Paper';
import AccountCircle from '@material-ui/icons/AccountCircle';
import FullScreenIcon from '@material-ui/icons/Fullscreen';
import FullScreenExitIcon from '@material-ui/icons/FullscreenExit';
import SecurityIcon from '@material-ui/icons/Security';
import PeopleIcon from '@material-ui/icons/People';
import VideoCallIcon from '@material-ui/icons/VideoCall';
import Tooltip from '@material-ui/core/Tooltip';
import MoreIcon from '@material-ui/icons/MoreVert';
import InfoIcon from '@material-ui/icons/Info';
import MoreHorizIcon from '@material-ui/icons/MoreHoriz';
import Logo from '../General/Logo';
import ShareIcon from '@material-ui/icons/Share';
import IconButton from '@material-ui/core/IconButton';
import { Build, Crop169, Crop32 } from '@material-ui/icons';
import ConfirmButton from '../General/ConfirmButton';
import AppsIcon from '@material-ui/icons/Apps';
import ViewCompactIcon from '@material-ui/icons/ViewCompact';
import * as settingsActions from '../../actions/settingsActions';

const styles = (theme) =>
	({
		persistentDrawerOpen :
		{
			width                          : 'calc(100% - 30vw)',
			marginLeft                     : '30vw',
			[theme.breakpoints.down('lg')] :
			{
				width      : 'calc(100% - 40vw)',
				marginLeft : '40vw'
			},
			[theme.breakpoints.down('md')] :
			{
				width      : 'calc(100% - 50vw)',
				marginLeft : '50vw'
			},
			[theme.breakpoints.down('sm')] :
			{
				width      : 'calc(100% - 70vw)',
				marginLeft : '70vw'
			},
			[theme.breakpoints.down('xs')] :
			{
				width      : 'calc(100% - 90vw)',
				marginLeft : '90vw'
			}
		},
		menuButton :
		{
			margin  : 0,
			padding : 0
		},
		logo :
		{
			display                      : 'none',
			marginLeft                   : 20,
			[theme.breakpoints.up('sm')] :
			{
				display : 'block'
			}
		},
		divider :
		{
			marginLeft : theme.spacing(3)
		},
		show :
		{
			opacity    : 1,
			transition : 'opacity .5s'
		},
		hide :
		{
			opacity    : 0,
			transition : 'opacity .5s'
		},
		grow :
		{
			flexGrow : 1
		},
		title :
		{
			display                      : 'none',
			marginLeft                   : 20,
			[theme.breakpoints.up('sm')] :
			{
				display : 'block'
			}
		},
		sectionDesktop : {
			display                      : 'none',
			[theme.breakpoints.up('md')] : {
				display : 'flex'
			}
		},
		sectionMobile : {
			display                      : 'flex',
			[theme.breakpoints.up('md')] : {
				display : 'none'
			}
		},
		actionButton :
		{
			margin  : theme.spacing(1, 0),
			padding : theme.spacing(0, 1)
		},
		disabledButton :
		{
			margin : theme.spacing(1, 0)
		},
		green :
		{
			color : 'rgba(0, 153, 0, 1)'
		},
		moreAction :
		{
			margin : theme.spacing(0.5, 0, 0.5, 1.5)
		},
		leaveRoom :
		{
			margin          : theme.spacing(1, 0),
			padding         : theme.spacing(0, 1),
			backgroundColor :	'red',
			width        			: '30px',
			height       			: '30px',
			borderRadius 			: '15px'
		}
	});

const PulsingBadge = withStyles((theme) =>
	({
		badge :
		{
			backgroundColor : theme.palette.secondary.main,
			'&::after'      :
			{
				position     : 'absolute',
				width        : '100%',
				height       : '100%',
				borderRadius : '50%',
				animation    : '$ripple 1.2s infinite ease-in-out',
				border       : `3px solid ${theme.palette.secondary.main}`,
				content      : '""'
			}
		},
		'@keyframes ripple' :
		{
			'0%' :
			{
				transform : 'scale(.8)',
				opacity   : 1
			},
			'100%' :
			{
				transform : 'scale(2.4)',
				opacity   : 0
			}
		}
	}))(Badge);

const TopBar = (props) =>
{
	const intl = useIntl();

	const [ mobileMoreAnchorEl, setMobileMoreAnchorEl ] = useState(null);
	const [ anchorEl, setAnchorEl ] = useState(null);
	const [ currentMenu, setCurrentMenu ] = useState(null);

	const handleExited = () =>
	{
		setCurrentMenu(null);
	};

	const handleMobileMenuOpen = (event) =>
	{
		setMobileMoreAnchorEl(event.currentTarget);
	};

	const handleMobileMenuClose = () =>
	{
		setMobileMoreAnchorEl(null);
	};

	const handleMenuOpen = (event, menu) =>
	{
		setAnchorEl(event.currentTarget);
		setCurrentMenu(menu);
	};

	const handleMenuClose = () =>
	{
		setAnchorEl(null);

		handleMobileMenuClose();
	};

	const {
		roomClient,
		room,
		peersLength,
		lobbyPeers,
		permanentTopBar,
		drawerOverlayed,
		toolAreaOpen,
		isMobile,
		myPicture,
		loggedIn,
		loginEnabled,
		fullscreenEnabled,
		fullscreen,
		onFullscreen,
		setSettingsOpen,
		setShareOpen,
		setExtraVideoOpen,
		setAboutOpen,
		setLockDialogOpen,
		openUsersTab,
		canProduceExtraVideo,
		canPromote,
		classes,
		handleChangeMode,
		handleChangeAspectRatio,
		settings
	} = props;

	const isMenuOpen = Boolean(anchorEl);
	const isMobileMenuOpen = Boolean(mobileMoreAnchorEl);

	const shareTooltip = intl.formatMessage({
		id             : 'tooltip.shareMeet',
		defaultMessage : 'Share meet'
	});

	const fullscreenTooltip = fullscreen ?
		intl.formatMessage({
			id             : 'tooltip.leaveFullscreen',
			defaultMessage : 'Leave fullscreen'
		})
		:
		intl.formatMessage({
			id             : 'tooltip.enterFullscreen',
			defaultMessage : 'Enter fullscreen'
		});

	const loginTooltip = loggedIn ?
		intl.formatMessage({
			id             : 'tooltip.logout',
			defaultMessage : 'Log out'
		})
		:
		intl.formatMessage({
			id             : 'tooltip.login',
			defaultMessage : 'Log in'
		});

	return (
		<React.Fragment>
			<AppBar
				position='fixed'
				className={classnames(
					room.toolbarsVisible || permanentTopBar ?
						classes.show : classes.hide,
					!(isMobile || drawerOverlayed) && toolAreaOpen ?
						classes.persistentDrawerOpen : null
				)}
			>
				<Toolbar>
					<Logo/>
					<div className={classes.grow} />
					<div className={classes.sectionDesktop}>
						<Tooltip
							title={intl.formatMessage({
								id             : 'label.moreActions',
								defaultMessage : 'More actions'
							})}
						>
							<IconButton
								aria-owns={
									isMenuOpen &&
									currentMenu === 'moreActions' ?
										'material-appbar' : undefined
								}
								aria-haspopup
								onClick={(event) => handleMenuOpen(event, 'moreActions')}
								color='inherit'
							>
								<MoreHorizIcon />
							</IconButton>
						</Tooltip>
						<Tooltip title={fullscreenTooltip}>
							<IconButton
								aria-label={intl.formatMessage({
									id             : 'tooltip.settings',
									defaultMessage : 'Settings'
								})}
								className={classes.actionButton}
								color='inherit'
								onClick={() =>
								{
									setSettingsOpen(!room.settingsOpen);
								}}
							>
								<Build />
							</IconButton>
						</Tooltip>
						{fullscreenEnabled &&
							<Tooltip title={fullscreenTooltip}>
								<IconButton
									aria-label={intl.formatMessage({
										id             : 'tooltip.enterFullscreen',
										defaultMessage : 'Enter fullscreen'
									})}
									className={classes.actionButton}
									color='inherit'
									onClick={onFullscreen}
								>
									{ fullscreen ?
										<FullScreenExitIcon />
										:
										<FullScreenIcon />
									}
								</IconButton>
							</Tooltip>
						}
						{ lobbyPeers.length > 0 &&
							<Tooltip
								title={intl.formatMessage({
									id             : 'tooltip.lobby',
									defaultMessage : 'Show lobby'
								})}
							>
								<span className={classes.disabledButton}>
									<IconButton
										aria-label={intl.formatMessage({
											id             : 'tooltip.lobby',
											defaultMessage : 'Show lobby'
										})}
										className={classes.actionButton}
										color='inherit'
										disabled={!canPromote}
										onClick={() => setLockDialogOpen(!room.lockDialogOpen)}
									>
										<PulsingBadge
											color='secondary'
											badgeContent={lobbyPeers.length}
										>
											<SecurityIcon />
										</PulsingBadge>
									</IconButton>
								</span>
							</Tooltip>
						}
						{ loginEnabled &&
							<Tooltip title={loginTooltip}>
								<IconButton
									aria-label={intl.formatMessage({
										id             : 'tooltip.login',
										defaultMessage : 'Log in'
									})}
									className={classes.actionButton}
									color='inherit'
									onClick={() =>
									{
										loggedIn ? roomClient.logout() : roomClient.login();
									}}
								>
									{ myPicture ?
										<Avatar src={myPicture} />
										:
										<AccountCircle className={loggedIn ? classes.green : null} />
									}
								</IconButton>
							</Tooltip>
						}
					</div>
					<div className={classes.sectionMobile}>
						{ lobbyPeers.length > 0 &&
						<Tooltip
							title={intl.formatMessage({
								id             : 'tooltip.lobby',
								defaultMessage : 'Show lobby'
							})}
						>
							<span className={classes.disabledButton}>
								<IconButton
									aria-label={intl.formatMessage({
										id             : 'tooltip.lobby',
										defaultMessage : 'Show lobby'
									})}
									className={classes.actionButton}
									color='inherit'
									disabled={!canPromote}
									onClick={() => setLockDialogOpen(!room.lockDialogOpen)}
								>
									<PulsingBadge
										color='secondary'
										badgeContent={lobbyPeers.length}
									>
										<SecurityIcon />
									</PulsingBadge>
								</IconButton>
							</span>
						</Tooltip>
						}
						<IconButton
							aria-haspopup
							onClick={handleMobileMenuOpen}
							color='inherit'
						>
							<MoreIcon />
						</IconButton>
					</div>
					<Tooltip
						title={intl.formatMessage({
							id             : 'tooltip.layout',
							defaultMessage : 'Layout'
						})}
					>
						<IconButton
							aria-label={intl.formatMessage({
								id             : 'tooltip.layout',
								defaultMessage : 'Layout'
							})}
							color='inherit'
							onClick={() =>
							{
								handleChangeMode(room.mode === 'democratic' ? 'filmstrip' : 'democratic');
							}}
						>
							<Badge
								color='primary'
							>
								{room.mode === 'filmstrip' ? <ViewCompactIcon /> : <AppsIcon />}
							</Badge>
						</IconButton>
					</Tooltip>
					<Tooltip
						title={intl.formatMessage({
							id             : 'tooltip.aspectRatio',
							defaultMessage : 'Aspect Ratio'
						})}
					>
						<IconButton
							aria-label={intl.formatMessage({
								id             : 'tooltip.aspectRatio',
								defaultMessage : 'Aspect Ratio'
							})}
							className={classes.actionButton}
							color='inherit'
							onClick={() =>
							{
								handleChangeAspectRatio(settings.aspectRatio === 1.777 ? 1.333 : 1.777);
							}}
						>
							{settings.aspectRatio === 1.777 ? <Crop169 /> : <Crop32 />}
						</IconButton>
					</Tooltip>
					<Tooltip title={shareTooltip}>
						<span className={classes.disabledButton}>
							<IconButton
								aria-label={intl.formatMessage({
									id             : 'tooltip.shareMeet',
									defaultMessage : 'Share Meet'
								})}
								className={classes.actionButton}
								color='inherit'
								onClick={() =>
								{
									setShareOpen(!room.shareOpen);
								}}
							>
								<ShareIcon/>
							</IconButton>
						</span>
					</Tooltip>
					<Tooltip
						title={intl.formatMessage({
							id             : 'tooltip.participants',
							defaultMessage : 'Show participants'
						})}
					>
						<IconButton
							aria-label={intl.formatMessage({
								id             : 'tooltip.participants',
								defaultMessage : 'Show participants'
							})}
							color='inherit'
							onClick={() => openUsersTab()}
						>
							<Badge
								color='primary'
								badgeContent={peersLength + 1}
							>
								<PeopleIcon />
							</Badge>
						</IconButton>
					</Tooltip>
					<div className={classes.divider} />
					<IconButton
						aria-label={intl.formatMessage({
							id             : 'tooltip.leave',
							defaultMessage : 'Leave'
						})}
						className={classes.leaveRoom}
						color='inherit'
					>
						{room.locked &&
							<ConfirmButton
								onClick={{
									'leave' : () =>
									{
										roomClient.close();
									},
									'locked' : () =>
									{
										roomClient.unlockRoom();
									}
								}}
								lockedRoom
								roomStatus={'locked'}
							/>
						}
						{!room.locked &&
							<ConfirmButton
								onClick={{
									'leave' : () =>
									{
										roomClient.close();
									},
									'locked' : () =>
									{
										roomClient.lockRoom();
									}
								}}
								roomStatus={'unLocked'}
								lockedRoom={false}
							/>
						}
					</IconButton>
				</Toolbar>
			</AppBar>

			<Popover
				anchorEl={anchorEl}
				anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
				transformOrigin={{ vertical: 'top', horizontal: 'left' }}
				open={isMenuOpen}
				onClose={handleMenuClose}
				onExited={handleExited}
				getContentAnchorEl={null}
			>
				{ currentMenu === 'moreActions' &&
					<Paper>
						<MenuItem
							disabled={!canProduceExtraVideo}
							onClick={() =>
							{
								handleMenuClose();
								setExtraVideoOpen(!room.extraVideoOpen);
							}}
						>
							<VideoCallIcon
								aria-label={intl.formatMessage({
									id             : 'label.addVideo',
									defaultMessage : 'Add video'
								})}
							/>
							<p className={classes.moreAction}>
								<FormattedMessage
									id='label.addVideo'
									defaultMessage='Add video'
								/>
							</p>
						</MenuItem>
						<MenuItem
							onClick={() =>
							{
								handleMenuClose();
								setAboutOpen(!room.aboutOpen);
							}}
						>
							<InfoIcon
								aria-label={intl.formatMessage({
									id             : 'room.about',
									defaultMessage : 'About'
								})}
							/>
							<p className={classes.moreAction}>
								<FormattedMessage
									id='room.about'
									defaultMessage='About'
								/>
							</p>
						</MenuItem>
					</Paper>
				}
			</Popover>
			<Menu
				anchorEl={mobileMoreAnchorEl}
				anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
				transformOrigin={{ vertical: 'bottom', horizontal: 'right' }}
				open={isMobileMenuOpen}
				onClose={handleMenuClose}
				getContentAnchorEl={null}
			>
				{ loginEnabled &&
					<MenuItem
						aria-label={loginTooltip}
						onClick={() =>
						{
							handleMenuClose();
							loggedIn ? roomClient.logout() : roomClient.login();
						}}
					>
						{ myPicture ?
							<Avatar src={myPicture} />
							:
							<AccountCircle className={loggedIn ? classes.green : null} />
						}
						{ loggedIn ?
							<p className={classes.moreAction}>
								<FormattedMessage
									id='tooltip.logout'
									defaultMessage='Log out'
								/>
							</p>
							:
							<p className={classes.moreAction}>
								<FormattedMessage
									id='tooltip.login'
									defaultMessage='Log in'
								/>
							</p>
						}
					</MenuItem>
				}
				<MenuItem
					aria-label={intl.formatMessage({
						id             : 'tooltip.settings',
						defaultMessage : 'Settings'
					})}
					onClick={() =>
					{
						handleMenuClose();
						setSettingsOpen(!room.settingsOpen);
					}}
				>
					<Build />
					<p className={classes.moreAction}>
						<FormattedMessage
							id='tooltip.settings'
							defaultMessage='Settings'
						/>
					</p>
				</MenuItem>
				{ fullscreenEnabled &&
					<MenuItem
						aria-label={intl.formatMessage({
							id             : 'tooltip.enterFullscreen',
							defaultMessage : 'Enter fullscreen'
						})}
						onClick={() =>
						{
							handleMenuClose();
							onFullscreen();
						}}
					>
						{ fullscreen ?
							<FullScreenExitIcon />
							:
							<FullScreenIcon />
						}
						<p className={classes.moreAction}>
							<FormattedMessage
								id='tooltip.enterFullscreen'
								defaultMessage='Enter fullscreen'
							/>
						</p>
					</MenuItem>
				}
				<MenuItem
					aria-label={intl.formatMessage({
						id             : 'tooltip.aspectRatio',
						defaultMessage : 'Aspect Ratio'
					})}
					onClick={() =>
					{
						handleMenuClose();
						handleChangeAspectRatio(settings.aspectRatio === 1.777 ? 1.333 : 1.777);
					}}
				>
					{settings.aspectRatio === 1.777 ? <Crop169 /> : <Crop32 />}
					<p className={classes.moreAction}>
						<FormattedMessage
							id='tooltip.aspectRatio'
							defaultMessage='Aspect Ratio'
						/>
					</p>
				</MenuItem>
				<MenuItem
					aria-label={intl.formatMessage({
						id             : 'label.moreActions',
						defaultMessage : 'Add video'
					})}
					onClick={(event) => handleMenuOpen(event, 'moreActions')}
				>
					<MoreIcon />
					<p className={classes.moreAction}>
						<FormattedMessage
							id='label.moreActions'
							defaultMessage='More actions'
						/>
					</p>
				</MenuItem>
			</Menu>
		</React.Fragment>
	);
};

TopBar.propTypes =
{
	roomClient              : PropTypes.object.isRequired,
	room                    : appPropTypes.Room.isRequired,
	isMobile                : PropTypes.bool.isRequired,
	peersLength             : PropTypes.number,
	lobbyPeers              : PropTypes.array,
	permanentTopBar         : PropTypes.bool.isRequired,
	drawerOverlayed         : PropTypes.bool.isRequired,
	toolAreaOpen            : PropTypes.bool.isRequired,
	myPicture               : PropTypes.string,
	loggedIn                : PropTypes.bool.isRequired,
	loginEnabled            : PropTypes.bool.isRequired,
	fullscreenEnabled       : PropTypes.bool,
	fullscreen              : PropTypes.bool,
	onFullscreen            : PropTypes.func.isRequired,
	setToolbarsVisible      : PropTypes.func.isRequired,
	setSettingsOpen         : PropTypes.func.isRequired,
	setShareOpen            : PropTypes.func.isRequired,
	setExtraVideoOpen       : PropTypes.func.isRequired,
	setHelpOpen             : PropTypes.func.isRequired,
	setAboutOpen            : PropTypes.func.isRequired,
	setLockDialogOpen       : PropTypes.func.isRequired,
	toggleToolArea          : PropTypes.func.isRequired,
	openUsersTab            : PropTypes.func.isRequired,
	unread                  : PropTypes.number.isRequired,
	canProduceExtraVideo    : PropTypes.bool.isRequired,
	canLock                 : PropTypes.bool.isRequired,
	canPromote              : PropTypes.bool.isRequired,
	classes                 : PropTypes.object.isRequired,
	theme                   : PropTypes.object.isRequired,
	handleChangeMode        : PropTypes.func.isRequired,
	handleChangeAspectRatio : PropTypes.func.isRequired,
	settings                : PropTypes.object.isRequired
};

const makeMapStateToProps = () =>
{
	const hasExtraVideoPermission =
		makePermissionSelector(permissions.EXTRA_VIDEO);

	const hasLockPermission =
		makePermissionSelector(permissions.CHANGE_ROOM_LOCK);

	const hasPromotionPermission =
		makePermissionSelector(permissions.PROMOTE_PEER);

	const mapStateToProps = (state) =>
		({
			room            : state.room,
			isMobile        : state.me.browser.platform === 'mobile',
			peersLength     : peersLengthSelector(state),
			lobbyPeers      : lobbyPeersKeySelector(state),
			permanentTopBar : state.settings.permanentTopBar,
			drawerOverlayed : state.settings.drawerOverlayed,
			toolAreaOpen    : state.toolarea.toolAreaOpen,
			loggedIn        : state.me.loggedIn,
			loginEnabled    : state.me.loginEnabled,
			myPicture       : state.me.picture,
			unread          : state.toolarea.unreadMessages +
				state.toolarea.unreadFiles + raisedHandsSelector(state),
			canProduceExtraVideo : hasExtraVideoPermission(state),
			canLock              : hasLockPermission(state),
			canPromote           : hasPromotionPermission(state),
			settings             : state.settings
		});

	return mapStateToProps;
};

const mapDispatchToProps = (dispatch) =>
	({
		setToolbarsVisible : (visible) =>
		{
			dispatch(roomActions.setToolbarsVisible(visible));
		},
		setSettingsOpen : (settingsOpen) =>
		{
			dispatch(roomActions.setSettingsOpen(settingsOpen));
		},
		setShareOpen : (shareOpen) =>
		{
			dispatch(roomActions.setShareOpen(shareOpen));
		},
		setExtraVideoOpen : (extraVideoOpen) =>
		{
			dispatch(roomActions.setExtraVideoOpen(extraVideoOpen));
		},
		setHelpOpen : (helpOpen) =>
		{
			dispatch(roomActions.setHelpOpen(helpOpen));
		},
		setAboutOpen : (aboutOpen) =>
		{
			dispatch(roomActions.setAboutOpen(aboutOpen));
		},
		setLockDialogOpen : (lockDialogOpen) =>
		{
			dispatch(roomActions.setLockDialogOpen(lockDialogOpen));
		},
		toggleToolArea : () =>
		{
			dispatch(toolareaActions.toggleToolArea());
		},
		openUsersTab : () =>
		{
			dispatch(toolareaActions.openToolArea());
			dispatch(toolareaActions.setToolTab('users'));
		},
		handleChangeMode : (mode) =>
		{
			dispatch(roomActions.setDisplayMode(mode));
		},
		handleChangeAspectRatio : (ratio) =>
		{
			dispatch(settingsActions.setAspectRatio(ratio));
		}
	});

export default withRoomContext(connect(
	makeMapStateToProps,
	mapDispatchToProps,
	null,
	{
		areStatesEqual : (next, prev) =>
		{
			return (
				prev.room === next.room &&
				prev.peers === next.peers &&
				prev.lobbyPeers === next.lobbyPeers &&
				prev.settings.permanentTopBar === next.settings.permanentTopBar &&
				prev.settings.drawerOverlayed === next.settings.drawerOverlayed &&
				prev.me.loggedIn === next.me.loggedIn &&
				prev.me.browser === next.me.browser &&
				prev.me.loginEnabled === next.me.loginEnabled &&
				prev.me.picture === next.me.picture &&
				prev.me.roles === next.me.roles &&
				prev.toolarea.unreadMessages === next.toolarea.unreadMessages &&
				prev.toolarea.unreadFiles === next.toolarea.unreadFiles &&
				prev.toolarea.toolAreaOpen === next.toolarea.toolAreaOpen
			);
		}
	}
)(withStyles(styles, { withTheme: true })(TopBar)));
