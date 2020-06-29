import React from 'react';
import { connect } from 'react-redux';
import * as appPropTypes from '../appPropTypes';
import { withStyles } from '@material-ui/core/styles';
import * as roomActions from '../../actions/roomActions';
import * as settingsActions from '../../actions/settingsActions';
import classnames from 'classnames';
import PropTypes from 'prop-types';
import { useIntl } from 'react-intl';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Switch from '@material-ui/core/Switch';

const styles = (theme) =>
	({
		setting :
		{
			padding : theme.spacing(2)
		},
		formControl :
		{
			display : 'flex'
		},
		switchLabel : {
			justifyContent : 'space-between',
			flex           : 'auto',
			display        : 'flex',
			padding        : theme.spacing(1),
			marginRight    : 0
		}
	});

const AppearanceSettings = ({
	isMobile,
	settings,
	onToggleAdvancedMode,
	onTogglePermanentTopBar,
	onToggleHiddenControls,
	onToggleButtonControlBar,
	onToggleDrawerOverlayed,
	classes
}) =>
{
	const intl = useIntl();

	return (
		<React.Fragment>
			<form className={classes.setting} autoComplete='off'>
				<FormControlLabel
					className={classnames(classes.setting, classes.switchLabel)}
					control={<Switch checked={settings.advancedMode} onChange={onToggleAdvancedMode} value='advancedMode' />}
					labelPlacement='start'
					label={intl.formatMessage({
						id             : 'settings.advancedMode',
						defaultMessage : 'Advanced mode'
					})}
				/>
				<FormControlLabel
					className={classnames(classes.setting, classes.switchLabel)}
					control={
						<Switch checked={settings.permanentTopBar} onChange={onTogglePermanentTopBar} value='permanentTopBar' />}
					labelPlacement='start'
					label={intl.formatMessage({
						id             : 'settings.permanentTopBar',
						defaultMessage : 'Permanent top bar'
					})}
				/>
				<FormControlLabel
					className={classnames(classes.setting, classes.switchLabel)}
					control={<Switch checked={settings.hiddenControls} onChange={onToggleHiddenControls} value='hiddenControls' />}
					labelPlacement='start'
					label={intl.formatMessage({
						id             : 'settings.hiddenControls',
						defaultMessage : 'Hidden media controls'
					})}
				/>
				<FormControlLabel
					className={classnames(classes.setting, classes.switchLabel)}
					control={<Switch checked={settings.buttonControlBar} onChange={onToggleButtonControlBar} value='buttonControlBar' />}
					labelPlacement='start'
					label={intl.formatMessage({
						id             : 'settings.buttonControlBar',
						defaultMessage : 'Separate media controls'
					})}
				/>
				{ !isMobile &&
					<FormControlLabel
						className={classnames(classes.setting, classes.switchLabel)}
						style={{ 'display': 'none' }}
						control={<Switch checked={settings.drawerOverlayed} onChange={onToggleDrawerOverlayed} value='drawerOverlayed' />}
						labelPlacement='start'
						label={intl.formatMessage({
							id             : 'settings.drawerOverlayed',
							defaultMessage : 'Side drawer over content'
						})}
					/>
				}
			</form>
		</React.Fragment>
	);
};

AppearanceSettings.propTypes =
{
	isMobile                  : PropTypes.bool.isRequired,
	room                      : appPropTypes.Room.isRequired,
	settings                  : PropTypes.object.isRequired,
	onTogglePermanentTopBar   : PropTypes.func.isRequired,
	onToggleHiddenControls    : PropTypes.func.isRequired,
	onToggleButtonControlBar  : PropTypes.func.isRequired,
	onToggleShowNotifications : PropTypes.func.isRequired,
	onToggleDrawerOverlayed   : PropTypes.func.isRequired,
	handleChangeMode          : PropTypes.func.isRequired,
	classes                   : PropTypes.object.isRequired,
	onToggleAdvancedMode      : PropTypes.func.isRequired
};

const mapStateToProps = (state) =>
	({
		isMobile : state.me.browser.platform === 'mobile',
		room     : state.room,
		settings : state.settings
	});

const mapDispatchToProps = {
	onTogglePermanentTopBar   : settingsActions.togglePermanentTopBar,
	onToggleHiddenControls    : settingsActions.toggleHiddenControls,
	onToggleShowNotifications : settingsActions.toggleShowNotifications,
	onToggleButtonControlBar  : settingsActions.toggleButtonControlBar,
	onToggleDrawerOverlayed   : settingsActions.toggleDrawerOverlayed,
	handleChangeMode          : roomActions.setDisplayMode,
	onToggleAdvancedMode      : settingsActions.toggleAdvancedMode
};

export default connect(
	mapStateToProps,
	mapDispatchToProps,
	null,
	{
		areStatesEqual : (next, prev) =>
		{
			return (
				prev.me.browser === next.me.browser &&
				prev.room === next.room &&
				prev.settings === next.settings
			);
		}
	}
)(withStyles(styles)(AppearanceSettings));